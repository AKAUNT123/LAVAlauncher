#include <jni.h>
#include <android/log.h>
#include <dlfcn.h>
#include <string>
#include <cstdlib>
#include <pthread.h>
#include <sched.h>
#include <sys/sysinfo.h>
#include <sys/resource.h>
#include <unistd.h>
#include <fstream>
#include <vector>

#define LOG_TAG "LavaNative"
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#define LOGW(...) __android_log_print(ANDROID_LOG_WARN, LOG_TAG, __VA_ARGS__)

static void* fcl_handle = nullptr;
static void* pojavexec_handle = nullptr;
static pthread_mutex_t init_mutex = PTHREAD_MUTEX_INITIALIZER;
static bool initialized = false;

extern "C" JNIEXPORT jboolean JNICALL
Java_com_lavalauncher_lava_LavaNative_initNative(JNIEnv* env, jobject thiz) {
    pthread_mutex_lock(&init_mutex);
    if (initialized) {
        pthread_mutex_unlock(&init_mutex);
        return JNI_TRUE;
    }
    
    LOGI("Initializing Lava native bridge");
    
    // Load FCL native library (libfcl.so provides loader hooks)
    fcl_handle = dlopen("libfcl.so", RTLD_LAZY | RTLD_GLOBAL);
    if (!fcl_handle) {
        LOGE("Failed to load libfcl.so: %s", dlerror());
        pthread_mutex_unlock(&init_mutex);
        return JNI_FALSE;
    }
    LOGI("Loaded libfcl.so");
    
    // Load PojavExec main library (libpojavexec.so provides JVM launch)
    pojavexec_handle = dlopen("libpojavexec.so", RTLD_LAZY | RTLD_GLOBAL);
    if (!pojavexec_handle) {
        LOGW("Failed to load libpojavexec.so: %s", dlerror());
    } else {
        LOGI("Loaded libpojavexec.so");
    }
    
    // Load AWT bridge
    void* awt_handle = dlopen("libpojavexec_awt.so", RTLD_LAZY | RTLD_GLOBAL);
    if (!awt_handle) {
        LOGW("Failed to load libpojavexec_awt.so: %s", dlerror());
    } else {
        LOGI("Loaded libpojavexec_awt.so");
    }
    
    initialized = true;
    pthread_mutex_unlock(&init_mutex);
    return JNI_TRUE;
}

extern "C" JNIEXPORT void JNICALL
Java_com_lavalauncher_lava_LavaNative_shutdownNative(JNIEnv* env, jobject thiz) {
    pthread_mutex_lock(&init_mutex);
    LOGI("Shutting down Lava native bridge");
    
    if (pojavexec_handle) {
        dlclose(pojavexec_handle);
        pojavexec_handle = nullptr;
    }
    if (fcl_handle) {
        dlclose(fcl_handle);
        fcl_handle = nullptr;
    }
    
    initialized = false;
    pthread_mutex_unlock(&init_mutex);
}

extern "C" JNIEXPORT jstring JNICALL
Java_com_lavalauncher_lava_LavaNative_getNativeVersion(JNIEnv* env, jobject thiz) {
    return env->NewStringUTF("LavaLauncher Native Bridge 1.0.0 (FCL 1.1.8.8 compatible)");
}

// CPU monitoring
extern "C" JNIEXPORT jdouble JNICALL
Java_com_lavalauncher_lava_LavaNative_getCPUTemperature(JNIEnv* env, jobject thiz) {
    // Try multiple thermal zones
    for (int i = 0; i < 10; i++) {
        char path[64];
        snprintf(path, sizeof(path), "/sys/class/thermal/thermal_zone%d/temp", i);
        FILE* fp = fopen(path, "r");
        if (fp) {
            long temp;
            if (fscanf(fp, "%ld", &temp) == 1) {
                fclose(fp);
                // Check if this is CPU thermal zone (typically zone 0-3)
                char type_path[64];
                snprintf(type_path, sizeof(type_path), "/sys/class/thermal/thermal_zone%d/type", i);
                FILE* type_fp = fopen(type_path, "r");
                if (type_fp) {
                    char type[32];
                    if (fscanf(type_fp, "%31s", type) == 1) {
                        fclose(type_fp);
                        // CPU related thermal zones
                        if (strstr(type, "cpu") || strstr(type, "CPU") || strstr(type, "thermal")) {
                            return temp / 1000.0; // Convert from millidegrees
                        }
                    }
                }
            } else {
                fclose(fp);
            }
        }
    }
    return -1.0;
}

extern "C" JNIEXPORT jlong JNICALL
Java_com_lavalauncher_lava_LavaNative_getAvailableMemory(JNIEnv* env, jobject thiz) {
    struct sysinfo info;
    if (sysinfo(&info) == 0) {
        return (jlong)info.freeram * info.mem_unit;
    }
    return -1;
}

extern "C" JNIEXPORT jlong JNICALL
Java_com_lavalauncher_lava_LavaNative_getTotalMemory(JNIEnv* env, jobject thiz) {
    struct sysinfo info;
    if (sysinfo(&info) == 0) {
        return (jlong)info.totalram * info.mem_unit;
    }
    return -1;
}

extern "C" JNIEXPORT jint JNICALL
Java_com_lavalauncher_lava_LavaNative_getCPUCoreCount(JNIEnv* env, jobject thiz) {
    return sysconf(_SC_NPROCESSORS_ONLN);
}

// CPU frequency monitoring
extern "C" JNIEXPORT jintArray JNICALL
Java_com_lavalauncher_lava_LavaNative_getCPUFrequencies(JNIEnv* env, jobject thiz) {
    int cores = sysconf(_SC_NPROCESSORS_ONLN);
    std::vector<int> freqs;
    
    for (int i = 0; i < cores; i++) {
        char path[64];
        snprintf(path, sizeof(path), "/sys/devices/system/cpu/cpu%d/cpufreq/scaling_cur_freq", i);
        FILE* fp = fopen(path, "r");
        if (fp) {
            long freq;
            if (fscanf(fp, "%ld", &freq) == 1) {
                freqs.push_back((int)(freq / 1000)); // Convert to MHz
            }
            fclose(fp);
        } else {
            freqs.push_back(0);
        }
    }
    
    jintArray result = env->NewIntArray(freqs.size());
    env->SetIntArrayRegion(result, 0, freqs.size(), freqs.data());
    return result;
}

// CPU affinity control
extern "C" JNIEXPORT void JNICALL
Java_com_lavalauncher_lava_LavaNative_setCPUAffinity(JNIEnv* env, jobject thiz, jint mask) {
    cpu_set_t cpuset;
    CPU_ZERO(&cpuset);
    for (int i = 0; i < 8; i++) {
        if (mask & (1 << i)) {
            CPU_SET(i, &cpuset);
        }
    }
    if (sched_setaffinity(0, sizeof(cpu_set_t), &cpuset) != 0) {
        LOGE("Failed to set CPU affinity: %s", strerror(errno));
    } else {
        LOGI("Set CPU affinity mask: 0x%x", mask);
    }
}

extern "C" JNIEXPORT jint JNICALL
Java_com_lavalauncher_lava_LavaNative_getCPUAffinity(JNIEnv* env, jobject thiz) {
    cpu_set_t cpuset;
    if (sched_getaffinity(0, sizeof(cpu_set_t), &cpuset) == 0) {
        int mask = 0;
        for (int i = 0; i < 8; i++) {
            if (CPU_ISSET(i, &cpuset)) {
                mask |= (1 << i);
            }
        }
        return mask;
    }
    return -1;
}

// Thread priority control
extern "C" JNIEXPORT void JNICALL
Java_com_lavalauncher_lava_LavaNative_setThreadPriority(JNIEnv* env, jobject thiz, jint tid, jint priority) {
    if (setpriority(PRIO_PROCESS, tid, priority) != 0) {
        LOGE("Failed to set thread priority for tid %d: %s", tid, strerror(errno));
    } else {
        LOGI("Set thread %d priority to %d", tid, priority);
    }
}

extern "C" JNIEXPORT jint JNICALL
Java_com_lavalauncher_lava_LavaNative_getThreadPriority(JNIEnv* env, jobject thiz, jint tid) {
    int priority = getpriority(PRIO_PROCESS, tid);
    if (priority == -1 && errno != 0) {
        return 0;
    }
    return priority;
}

// Process priority (nice value)
extern "C" JNIEXPORT void JNICALL
Java_com_lavalauncher_lava_LavaNative_setProcessPriority(JNIEnv* env, jobject thiz, jint priority) {
    if (setpriority(PRIO_PROCESS, 0, priority) != 0) {
        LOGE("Failed to set process priority: %s", strerror(errno));
    } else {
        LOGI("Set process priority to %d", priority);
    }
}

// Memory info
extern "C" JNIEXPORT jlong JNICALL
Java_com_lavalauncher_lava_LavaNative_getMemoryInfo(JNIEnv* env, jobject thiz, jint type) {
    // type: 0=total, 1=free, 2=available, 3=buffers, 4=cached
    struct sysinfo info;
    if (sysinfo(&info) != 0) return -1;
    
    switch (type) {
        case 0: return (jlong)info.totalram * info.mem_unit;
        case 1: return (jlong)info.freeram * info.mem_unit;
        case 2: return (jlong)(info.freeram + info.bufferram + info.freeram) * info.mem_unit; // approximate available
        case 3: return (jlong)info.bufferram * info.mem_unit;
        case 4: return (jlong)(info.totalram - info.freeram - info.bufferram) * info.mem_unit; // approximate cached
        default: return -1;
    }
}

// Check if FCL native libraries are loaded
extern "C" JNIEXPORT jboolean JNICALL
Java_com_lavalauncher_lava_LavaNative_areNativeLibrariesLoaded(JNIEnv* env, jobject thiz) {
    return initialized ? JNI_TRUE : JNI_FALSE;
}

// Get FCL native library paths (for debugging)
extern "C" JNIEXPORT jstring JNICALL
Java_com_lavalauncher_lava_LavaNative_getLoadedLibraryPaths(JNIEnv* env, jobject thiz) {
    std::string paths = "Loaded FCL native libraries:\n";
    if (fcl_handle) paths += "  libfcl.so - OK\n";
    if (pojavexec_handle) paths += "  libpojavexec.so - OK\n";
    
    // Check other libraries
    const char* libs[] = {
        "libpojavexec_awt.so",
        "libbytehook.so",
        "libandroidnsbypass.so",
        "liblinkerhook.so",
        "libawt_headless.so",
        "libawt_xawt.so",
        "libvulkan_check.so",
        "libvkshim.so",
        "libglxshim.so",
        "libjsound.so"
    };
    
    for (const char* lib : libs) {
        void* handle = dlopen(lib, RTLD_LAZY | RTLD_NOLOAD);
        if (handle) {
            paths += "  ";
            paths += lib;
            paths += " - OK\n";
            dlclose(handle);
        } else {
            paths += "  ";
            paths += lib;
            paths += " - NOT LOADED\n";
        }
    }
    
    return env->NewStringUTF(paths.c_str());
}
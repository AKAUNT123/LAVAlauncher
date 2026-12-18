package com.lavalauncher.lava

import android.content.Context
import android.util.Log

object LavaNative {
    private const val TAG = "LavaNative"
    
    init {
        try {
            System.loadLibrary("lava_bridge")
            Log.i(TAG, "Loaded lava_bridge native library")
        } catch (e: UnsatisfiedLinkError) {
            Log.e(TAG, "Failed to load lava_bridge: ${e.message}")
        }
    }
    
    @JvmStatic
    external fun initNative(): Boolean
    
    @JvmStatic
    external fun shutdownNative()
    
    @JvmStatic
    external fun getNativeVersion(): String
    
    @JvmStatic
    external fun getCPUTemperature(): Double
    
    @JvmStatic
    external fun getAvailableMemory(): Long
    
    @JvmStatic
    external fun getTotalMemory(): Long
    
    @JvmStatic
    external fun getCPUCoreCount(): Int
    
    @JvmStatic
    external fun getCPUFrequencies(): IntArray
    
    @JvmStatic
    external fun setCPUAffinity(mask: Int)
    
    @JvmStatic
    external fun getCPUAffinity(): Int
    
    @JvmStatic
    external fun setThreadPriority(tid: Int, priority: Int)
    
    @JvmStatic
    external fun getThreadPriority(tid: Int): Int
    
    @JvmStatic
    external fun setProcessPriority(priority: Int)
    
    @JvmStatic
    external fun getMemoryInfo(type: Int): Long
    
    @JvmStatic
    external fun areNativeLibrariesLoaded(): Boolean
    
    @JvmStatic
    external fun getLoadedLibraryPaths(): String
    
    fun initialize(context: Context): Boolean {
        return initNative()
    }
    
    fun shutdown() {
        shutdownNative()
    }
    
    companion object {
        const val MEM_TOTAL = 0
        const val MEM_FREE = 1
        const val MEM_AVAILABLE = 2
        const val MEM_BUFFERS = 3
        const val MEM_CACHED = 4
    }
}
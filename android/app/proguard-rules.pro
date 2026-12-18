# LavaLauncher ProGuard Rules

# Keep FCL classes
-keep class com.tungsten.fcl.** { *; }
-keep class com.tungsten.fclcore.** { *; }
-keep class com.tungsten.fcllibrary.** { *; }
-keep class com.tungsten.fclauncher.** { *; }

# Keep LavaLauncher classes
-keep class com.lavalauncher.lava.** { *; }
-keep class com.lavalauncher.app.** { *; }

# Keep React Native classes
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.soloader.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.proguard.** { *; }

# Keep JNI native methods
-keepclasseswithmembernames class * {
    native <methods>;
}

# Keep JNI classes
-keep class com.lavalauncher.lava.LavaNative { *; }
-keep class com.oracle.dalvik.VMLauncher { *; }

# Keep GSON classes
-keep class com.google.gson.** { *; }
-keepattributes *Annotation*
-keepattributes Signature

# Keep Apache Commons classes
-keep class org.apache.commons.** { *; }

# Keep NanoHTTPD classes
-keep class fi.iki.elonen.** { *; }

# Keep OpenNBT classes
-keep class com.github.steveice10.opennbt.** { *; }

# Keep Kotlin stdlib
-keep class kotlin.** { *; }

# Keep ByteHook
-keep class com.bytedance.bytehook.** { *; }

# Keep Android device names
-keep class com.jaredrummler.android.device.** { *; }

# Keep ZipFileSystem
-keep class com.sun.nio.zipfs.** { *; }

# Keep LWJGL
-keep class org.lwjgl.** { *; }

# Keep FCL Bridge callbacks
-keep interface com.tungsten.fclauncher.bridge.FCLBridgeCallback { *; }
-keep class com.tungsten.fclauncher.bridge.FCLBridge { *; }

# Don't optimize/obfuscate native library loading
-keep class java.lang.System { *; }
-keep class java.lang.Runtime { *; }

# Keep enum values
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}

# Suppress warnings for missing classes
-dontwarn com.bytedance.bytehook.**
-dontwarn org.lwjgl.**
-dontwarn com.sun.nio.zipfs.**
-dontwarn fi.iki.elonen.**
-dontwarn com.github.steveice10.opennbt.**
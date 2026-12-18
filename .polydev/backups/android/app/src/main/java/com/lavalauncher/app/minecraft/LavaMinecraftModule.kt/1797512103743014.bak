package com.lavalauncher.app.minecraft

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.WritableMap
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.bridge.ReactMethod
import com.lavalauncher.lava.LavaBoostEngine

@ReactModule(name = "LavaMinecraftModule")
public class LavaMinecraftModule : ReactContextBaseJavaModule() {

    public constructor() : super()

    public constructor(reactContext: ReactApplicationContext) : super(reactContext)

    @ReactMethod
    public fun launchMinecraft(String version, Promise promise) {
        promise?.resolve(null)
    }

    @ReactMethod
    public fun getMinecraftVersion(): Promise? {
        return Promise.resolve("1.21.4")
    }

    @ReactMethod
    public fun isMinecraftInstalled(): Promise? {
        return Promise.resolve(false)
    }

    @ReactMethod
    public fun getLavaBoostSettings(Int ramMb, Int cores, String? profileName): Promise? {
        val settings = LavaBoostEngine.compute(ramMb, cores, profileName)
        val map = WritableMap()
        map.putInt("heapMb", settings.getHeapMb())
        map.putInt("renderDistance", settings.getRenderDistance())
        map.putInt("chunkLoadLimit", settings.getChunkLoadLimit())
        map.putInt("cpuThreads", settings.getCpuThreads())
        map.putString("profile", profileName == null ? "" : profileName)
        return Promise.resolve(map)
    }
}

package com.lavalauncher.app.minecraft

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.viewmanager.ViewManager
import java.util.List

class LavaMinecraftPackage : ReactPackage {
    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> {
        return listOf(LavaMinecraftModule(reactContext))
    }
    override fun createViewManagers(): List<ViewManager> = emptyList()
}
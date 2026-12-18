package com.lavalauncher.lava

object LavaJVM {
    fun buildArgs(settings: LavaBoostEngine.Settings): List<String> = settings.jvmArgs
}

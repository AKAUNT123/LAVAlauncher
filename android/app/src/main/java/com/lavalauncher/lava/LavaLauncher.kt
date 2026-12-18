package com.lavalauncher.lava

object LavaLauncher {
    fun buildCommand(version: String, settings: LavaBoostEngine.Settings): List<String> {
        val javaBin = "/data/data/com.lavalauncher/files/jre/bin/java"
        val args = mutableListOf(javaBin)
        args.addAll(LavaJVM.buildArgs(settings))
        args.add("-cp")
        args.add("minecraft-launcher.jar")
        args.add("net.minecraft.client.main.Main")
        args.add("--version")
        args.add(version)
        return args
    }
}

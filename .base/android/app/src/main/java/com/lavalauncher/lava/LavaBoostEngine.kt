package com.lavalauncher.lava

object LavaBoostEngine {
    data class Settings(
        val heapMb: Int,
        val jvmArgs: List<String>,
        val renderDistance: Int,
        val chunkLoadLimit: Int,
        val cpuThreads: Int
    )

    enum class Profile { BALANCED, PERFORMANCE, EXTREME_FPS, SMART_AUTO }

    data class ProfileSpec(
        val renderDistance: Int,
        val resolution: Int,
        val particles: Int,
        val heapMb: Int,
        val gc: String,
        val cpuThreads: Int,
        val enableUltra: Boolean
    )

    companion object {
        val PROFILES = mapOf(
            "BALANCED" to ProfileSpec(6, 480, 500, 1024, "G1", 2, false),
            "PERFORMANCE" to ProfileSpec(8, 720, 800, 1536, "G1", 3, false),
            "EXTREME_FPS" to ProfileSpec(4, 320, 200, 768, "G1", 2, false),
            "SMART_AUTO" to ProfileSpec(6, 480, 400, 1024, "G1", 2, true)
        )
    }

    fun compute(ramMb: Int, cores: Int, profileName: String? = null): Settings {
        val heapMb = (ramMb * 0.5).toInt().coerceAtLeast(512).coerceAtMost(2048)
        val jvmArgs = mutableListOf(
            "-Xmx${heapMb}m",
            "-Xms${heapMb}m",
            "-XX:MaxGCPauseMillis=100",
            "-XX:+UseG1GC"
        )
        val renderDistance = (cores / 2).coerceIn(2, 8)
        val chunkLoadLimit = (renderDistance * 4).coerceAtLeast(4)
        val cpuThreads = cores.coerceAtLeast(1).coerceAtMost(4)
        if (profileName != null && PROFILES.containsKey(profileName)) {
            val spec = PROFILES[profileName]!!
            val heap = spec.heapMb.coerceAtLeast(512).coerceAtMost(2048)
            jvmArgs[0] = "-Xmx${heap}m"
            jvmArgs[1] = "-Xms${heap}m"
            renderDistance = spec.renderDistance.coerceIn(2, 8)
            chunkLoadLimit = (renderDistance * 4).coerceAtLeast(4)
            cpuThreads = spec.cpuThreads.coerceAtLeast(1).coerceAtMost(4)
            return Settings(heap, jvmArgs, renderDistance, chunkLoadLimit, cpuThreads)
        }
        return Settings(heapMb, jvmArgs, renderDistance, chunkLoadLimit, cpuThreads)
    }
}

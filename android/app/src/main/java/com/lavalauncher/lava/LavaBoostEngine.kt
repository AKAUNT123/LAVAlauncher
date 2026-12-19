package com.lavalauncher.lava
import com.lavalauncher.lava.version.UniversalVersionOptimizationSystem

object LavaBoostEngine {
    data class Settings(
        val heapMb: Int,
        val jvmArgs: List<String>,
        val gameArgs: List<String>,
        val renderDistance: Int,
        val simulationDistance: Int,
        val chunkLoadLimit: Int,
        val cpuThreads: Int
    )

    enum class Profile { BALANCED, PERFORMANCE, EXTREME_FPS, SMART_AUTO }

    data class ProfileSpec(
        val renderDistance: Int,
        val simulationDistance: Int,
        val resolution: Int,
        val particles: Int,
        val heapMb: Int,
        val gc: String,
        val cpuThreads: Int,
        val enableUltra: Boolean
    )

    companion object {
        val PROFILES = mapOf(
            "BALANCED" to ProfileSpec(6, 4, 480, 500, 1024, "G1", 2, false),
            "PERFORMANCE" to ProfileSpec(8, 6, 720, 800, 1536, "G1", 3, false),
            "EXTREME_FPS" to ProfileSpec(4, 2, 320, 200, 768, "G1", 2, false),
            "SMART_AUTO" to ProfileSpec(6, 4, 480, 400, 1024, "G1", 2, true)
        )
    }

    fun compute(ramMb: Int, cores: Int, profileName: String? = null, versionId: String? = null): Settings {
        val heapMb = (ramMb * 0.5).toInt().coerceAtLeast(512).coerceAtMost(2048)
        val optimized = UniversalVersionOptimizationSystem.generate(versionId ?: "1.21.4", profileName ?: "SMART_AUTO", ramMb, cores)

        val jvmArgs = mutableListOf(
            "-Xmx${heapMb}m",
            "-Xms${heapMb}m",
            "-XX:MaxGCPauseMillis=100",
            "-XX:+UseG1GC",
            "-XX:ParallelGCThreads=${cores.coerceAtLeast(1).coerceAtMost(4)}",
            "-XX:ConcGCThreads=${cores.coerceAtLeast(1).coerceAtMost(4)}"
        )
        val gameArgs = mutableListOf<String>()
        var renderDistance = (cores / 2).coerceIn(2, 8)
        var simulationDistance = (cores / 3).coerceIn(2, 6)
        var chunkLoadLimit = (renderDistance * 4).coerceAtLeast(4)
        var cpuThreads = cores.coerceAtLeast(1).coerceAtMost(4)

        val optimized = UniversalVersionOptimizationSystem.generate(versionId ?: "1.21.4", profileName ?: "SMART_AUTO", ramMb, cores)

        // Apply version-specific optimization as defaults
        if (optimized.jvmFlags.isNotEmpty()) {
            jvmArgs.addAll(optimized.jvmFlags.split(" ").filter { it.isNotEmpty() })
        }
        renderDistance = optimized.renderDistance.coerceIn(2, 8)
        simulationDistance = optimized.simulationDistance.coerceIn(2, 6)
        chunkLoadLimit = optimized.chunkLoadLimit.coerceAtLeast(4)
        cpuThreads = optimized.cpuThreads.coerceAtLeast(1).coerceAtMost(4)

        if (profileName != null && PROFILES.containsKey(profileName)) {
            val spec = PROFILES[profileName]!!
            val heap = spec.heapMb.coerceAtLeast(512).coerceAtMost(2048)
            jvmArgs[0] = "-Xmx${heap}m"
            jvmArgs[1] = "-Xms${heap}m"
            renderDistance = spec.renderDistance.coerceIn(2, 8)
            simulationDistance = spec.simulationDistance.coerceIn(2, 6)
            chunkLoadLimit = (renderDistance * 4).coerceAtLeast(4)
            cpuThreads = spec.cpuThreads.coerceAtLeast(1).coerceAtMost(4)
            jvmArgs[4] = "-XX:ParallelGCThreads=${cpuThreads}"
            jvmArgs[5] = "-XX:ConcGCThreads=${cpuThreads}"
            gameArgs.add("--renderDistance=${renderDistance}")
            gameArgs.add("--simulationDistance=${simulationDistance}")
            return Settings(heap, jvmArgs, gameArgs, renderDistance, simulationDistance, chunkLoadLimit, cpuThreads)
        }
        gameArgs.add("--renderDistance=${renderDistance}")
        gameArgs.add("--simulationDistance=${simulationDistance}")
        return Settings(heapMb, jvmArgs, gameArgs, renderDistance, simulationDistance, chunkLoadLimit, cpuThreads)
    }
}

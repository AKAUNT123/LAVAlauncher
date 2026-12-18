package com.lavalauncher.lava

interface FrameSampler {
    fun onFrame(frameTimeMs: Double)
    fun averageFps(): Double
}

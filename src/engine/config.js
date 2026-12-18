/**
 * LAVA Performance Engine — Default Configuration
 * Optimized for Xiaomi Redmi A3 (MediaTek Helio G36)
 * 
 * Helio G36 specs:
 * - 4x Cortex-A53 @ 2.3 GHz
 * - Mali-G52 RC2_2
 * - 2GB RAM (device)
 * - Android 13 (Go edition)
 */

const CONFIG = {
  // Device profile
  device: {
    name: 'Xiaomi Redmi A3',
    cpu: 'MediaTek Helio G36',
    cpuCores: 4,
    cpuArch: 'arm64-v8a',
    gpu: 'Mali-G52 RC2_2',
    ramTotal: 2048, // MB
    ramAvailable: 1024, // MB (after OS)
    screenDensity: 'mdpi',
    androidVersion: 13,
    isGoEdition: true
  },

  // Target performance
  performance: {
    targetFpsMin: 40,
    targetFpsMax: 60,
    targetFpsIdeal: 50,
    fpsDropThreshold: 35, // Below this, aggressive optimization
    fpsRecoveryThreshold: 55, // Above this, gradually restore quality
    fpsSampleWindow: 5000, // ms — window for FPS averaging
    fpsAdjustInterval: 2000, // ms — minimum interval between adjustments
    fpsStabilityWindow: 10000 // ms — how long to wait before restoring quality
  },

  // Render optimization
  render: {
    // Dynamic resolution
    resolution: {
      base: 480, // Base render resolution (px)
      min: 320,
      max: 720,
      step: 40,
      autoAdjust: true
    },
    // Rendering quality
    renderDistance: {
      base: 6, // chunks
      min: 3,
      max: 10,
      autoAdjust: true
    },
    simulationDistance: {
      base: 4,
      min: 2,
      max: 8,
      autoAdjust: true
    },
    // Effects
    particles: {
      enabled: true,
      maxCount: 500,
      autoReduce: true
    },
    clouds: {
      enabled: false,
      autoDisable: true
    },
    animations: {
      water: true,
      lava: true,
      fire: true,
      portal: true,
      autoReduce: true
    },
    lighting: {
      smoothLighting: true,
      ambientOcclusion: false,
      shadows: false
    },
    transparency: {
      waterTransparency: true,
      glassTransparency: true,
      autoOptimize: true
    },
    // OpenGL ES optimization
    opengl: {
      maxTextureSize: 2048,
      maxViewportSize: 2048,
      maxAnisotropy: 2,
      vsync: false,
      forceSoftwareFallback: false
    }
  },

  // Chunk optimization
  chunk: {
    maxLoadedChunks: 64,
    maxGenerationTasks: 2,
    chunkLoadPriority: 'nearest-first',
    meshBuildBatchSize: 8,
    backgroundTaskLimit: 3,
    chunkGenerationRate: 4, // chunks per second max
    preventLoadSpikes: true,
    chunkQueueManagement: true
  },

  // JVM optimization
  jvm: {
    // RAM allocation (percentage of available)
    heapSize: {
      minPercent: 25,
      maxPercent: 60,
      defaultPercent: 40,
      autoAdjust: true
    },
    // GC optimization
    gc: {
      useG1GC: true,
      g1HeapRegionSize: '4m',
      g1MaxNewSizePercent: 25,
      g1MixedGCLiveThresholdPercent: 65,
      parallelGCThreads: 2,
      concurrentGCThreads: 1,
      gcLogging: false,
      gcInterval: 5000 // ms between GC cycles
    },
    // Thread optimization
    threads: {
      maxWorkerThreads: 2,
      ioThreads: 1,
      renderThreads: 1,
      reduceParallelism: true
    },
    // Version-specific flags
    versionFlags: {
      '1.21.4': {
        javaVersion: '21',
        extraFlags: [
          '-XX:+UseStringDeduplication',
          '-XX:+UseNUMA',
          '-XX:MaxGCPauseMillis=20'
        ]
      },
      '1.21.5': {
        javaVersion: '21',
        extraFlags: [
          '-XX:+UseStringDeduplication',
          '-XX:+UseNUMA',
          '-XX:MaxGCPauseMillis=20'
        ]
      },
      '1.21.6': {
        javaVersion: '21',
        extraFlags: [
          '-XX:+UseStringDeduplication',
          '-XX:+UseNUMA',
          '-XX:MaxGCPauseMillis=20'
        ]
      },
      '1.21.8': {
        javaVersion: '21',
        extraFlags: [
          '-XX:+UseStringDeduplication',
          '-XX:+UseNUMA',
          '-XX:MaxGCPauseMillis=20'
        ]
      }
    }
  },

  // CPU optimization
  cpu: {
    coreAffinity: true,
    affinityCores: [0, 1], // Use only performance cores
    backgroundTaskLimit: 2,
    temperatureThreshold: 75, // Celsius — throttle above this
    thermalThrottling: true,
    powerSavingMode: true,
    governor: 'interactive'
  },

  // Memory optimization
  memory: {
    maxHeapPercent: 60,
    minHeapPercent: 25,
    autoCleanup: true,
    cleanupInterval: 30000, // ms
    cacheLimit: 128, // MB
    preventLeaks: true,
    objectPoolSize: 1000
  },

  // Ultra Performance Mode
  ultra: {
    resolution: 320,
    renderDistance: 3,
    simulationDistance: 2,
    particles: false,
    clouds: false,
    animations: {
      water: false,
      lava: false,
      fire: false,
      portal: false
    },
    lighting: {
      smoothLighting: false,
      ambientOcclusion: false,
      shadows: false
    },
    transparency: {
      waterTransparency: false,
      glassTransparency: false
    },
    chunkLoadLimit: 32,
    maxGenerationTasks: 1,
    jvmHeapPercent: 35,
    backgroundTasks: 1
  },

  // Mods configuration
  mods: {
    sodium: {
      enabled: true,
      version: '0.5.8',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    lithium: {
      enabled: true,
      version: '0.12.2',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    ferriteCore: {
      enabled: true,
      version: '7.2.0',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    immediatelyFast: {
      enabled: true,
      version: '1.3.4',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    entityCulling: {
      enabled: true,
      version: '1.7.2',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    modernFix: {
      enabled: true,
      version: '5.11.0',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    moreCulling: {
      enabled: true,
      version: '1.3.0',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    },
    enhancedBlockEntities: {
      enabled: true,
      version: '1.2.0',
      compatibleVersions: ['1.21.4', '1.21.5', '1.21.6', '1.21.8']
    }
  },

  // Performance profiles
  profiles: {
    BALANCED: {
      name: 'BALANCED',
      renderDistance: 6,
      resolution: 480,
      particles: 500,
      heapMb: 1024,
      gc: 'G1',
      cpuThreads: 2,
      enableUltra: false
    },
    PERFORMANCE: {
      name: 'PERFORMANCE',
      renderDistance: 8,
      resolution: 720,
      particles: 800,
      heapMb: 1536,
      gc: 'G1',
      cpuThreads: 3,
      enableUltra: false
    },
    EXTREME_FPS: {
      name: 'EXTREME FPS',
      renderDistance: 4,
      resolution: 320,
      particles: 200,
      heapMb: 768,
      gc: 'G1',
      cpuThreads: 2,
      enableUltra: false
    },
    SMART_AUTO: {
      name: 'SMART AUTO',
      renderDistance: 6,
      resolution: 480,
      particles: 400,
      heapMb: 1024,
      gc: 'G1',
      cpuThreads: 2,
      enableUltra: true
    }
  },

  // Benchmark settings
  benchmark: {
    duration: 30000, // ms — 30 seconds
    testPositions: 5,
    minSamples: 100,
    configurations: [
      { name: 'Default', renderDistance: 6, resolution: 480, mods: true },
      { name: 'Optimized', renderDistance: 5, resolution: 400, mods: true },
      { name: 'Ultra', renderDistance: 3, resolution: 320, mods: true },
      { name: 'No Mods', renderDistance: 5, resolution: 400, mods: false },
      { name: 'Ultra No Mods', renderDistance: 3, resolution: 320, mods: false }
    ]
  }
};

export default CONFIG;

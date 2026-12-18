/**
 * LAVA Performance Engine — Main Engine
 * Coordinates all optimization subsystems
 * Integrates with NativeBridge for actual device control
 */

import CONFIG from './config.js';
import DeviceDetector from './DeviceDetector.js';
import RenderOptimizer from './render/RenderOptimizer.js';
import ChunkOptimizer from './chunk/ChunkOptimizer.js';
import JvmOptimizer from './jvm/JvmOptimizer.js';
import GcOptimizer from './jvm/GcOptimizer.js';
import CpuOptimizer from './cpu/CpuOptimizer.js';
import MemoryOptimizer from './memory/MemoryOptimizer.js';
import AiBoost from './ai/AiBoost.js';
import ModManager from './mods/ModManager.js';
import ModCompatibility from './mods/ModCompatibility.js';
import UltraMode from './ultra/UltraMode.js';
import FpsBenchmark from './benchmark/FpsBenchmark.js';
import NativeBridge from './NativeBridge.js';

class LavaEngine {
  constructor() {
    this.config = CONFIG;
    this.deviceDetector = new DeviceDetector();
    this.renderOptimizer = new RenderOptimizer(CONFIG.render);
    this.chunkOptimizer = new ChunkOptimizer(CONFIG.chunk);
    this.jvmOptimizer = new JvmOptimizer(CONFIG.jvm);
    this.gcOptimizer = new GcOptimizer(CONFIG.jvm.gc);
    this.cpuOptimizer = new CpuOptimizer(CONFIG.cpu);
    this.memoryOptimizer = new MemoryOptimizer(CONFIG.memory);
    this.aiBoost = new AiBoost({
      monitorInterval: CONFIG.performance.fpsAdjustInterval,
      getFps: () => this.getFps(),
      getRamUsage: () => this.memoryOptimizer.getRamUsage(),
      getTemperature: () => this.deviceDetector.getTemperature(),
      optimizeForLowFps: async () => {
        await this.renderOptimizer.reduceResolution();
        await this.chunkOptimizer.reduceChunkLoad();
        await this.memoryOptimizer.optimizeForLowFps();
        await this.cpuOptimizer.optimizeForLowFps();
      },
      optimizeForHighFps: async () => {
        await this.renderOptimizer.increaseResolution();
        await this.chunkOptimizer.increaseChunkLoad();
        await this.memoryOptimizer.optimizeForHighFps();
        await this.cpuOptimizer.optimizeForHighFps();
      }
    });
    this.modCompatibility = new ModCompatibility(CONFIG.mods);
    this.modManager = new ModManager({ modCompatibility: this.modCompatibility });
    this.ultraMode = new UltraMode({
      ...CONFIG.ultra,
      renderOptimizer: this.renderOptimizer,
      chunkOptimizer: this.chunkOptimizer,
      jvmOptimizer: this.jvmOptimizer,
      cpuOptimizer: this.cpuOptimizer
    });
    this.benchmark = new FpsBenchmark(CONFIG.benchmark);
    this.nativeBridge = NativeBridge;
    
    this.deviceInfo = null;
    this.isInitialized = false;
    this.isRunning = false;
    this.currentConfig = null;
    this.listeners = [];
  }

  /**
   * Initialize the engine
   */
  async initialize() {
    if (this.isInitialized) return;

    // Initialize native bridge first
    if (this.nativeBridge.isAvailable) {
      await this.nativeBridge.initialize();
    }

    // Detect device
    this.deviceInfo = await this.deviceDetector.detect();
    
    // Initialize subsystems
    await this.renderOptimizer.initialize();
    await this.chunkOptimizer.initialize();
    await this.jvmOptimizer.initialize();
    await this.gcOptimizer.initialize();
    await this.cpuOptimizer.initialize();
    await this.memoryOptimizer.initialize();
    await this.aiBoost.initialize();
    await this.modManager.initialize();
    await this.modCompatibility.initialize();
    await this.ultraMode.initialize();
    await this.benchmark.initialize();

    this.isInitialized = true;
    this.currentConfig = this.getDefaultConfig();

    // Apply initial CPU affinity
    if (this.currentConfig.cpu?.affinityCores) {
      await this.cpuOptimizer.setCoreAffinity(this.currentConfig.cpu.affinityCores);
    }

    this._notifyListeners('initialized', {
      device: this.deviceInfo,
      config: this.currentConfig
    });

    console.log('[LAVA Engine] Initialized for', this.deviceInfo?.device?.model || 'Unknown');
  }

  /**
   * Get default configuration
   */
  getDefaultConfig() {
    return {
      render: this.renderOptimizer.getDefaultConfig(),
      chunk: this.chunkOptimizer.getDefaultConfig(),
      jvm: this.jvmOptimizer.getDefaultConfig(),
      cpu: this.cpuOptimizer.getDefaultConfig(),
      memory: this.memoryOptimizer.getDefaultConfig(),
      ultra: this.ultraMode.isActive(),
      mods: this.modManager.getEnabledMods()
    };
  }

  /**
   * Start the engine
   */
  async start() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    this.isRunning = true;
    await this.aiBoost.startMonitoring();
    this._notifyListeners('started', { config: this.currentConfig });
    console.log('[LAVA Engine] Started');
  }

  /**
   * Stop the engine
   */
  async stop() {
    this.isRunning = false;
    await this.aiBoost.stopMonitoring();
    this._notifyListeners('stopped');
    console.log('[LAVA Engine] Stopped');
  }

  /**
   * Apply configuration
   */
  async applyConfig(config) {
    this.currentConfig = config;
    
    await this.renderOptimizer.applyConfig(config.render);
    await this.chunkOptimizer.applyConfig(config.chunk);
    await this.jvmOptimizer.applyConfig(config.jvm);
    await this.cpuOptimizer.applyConfig(config.cpu);
    await this.memoryOptimizer.applyConfig(config.memory);
    
    this._notifyListeners('configApplied', { config });
  }

  /**
   * Toggle Ultra Performance Mode
   */
  async toggleUltraMode() {
    const isActive = this.ultraMode.toggle();
    await this.applyConfig(this.ultraMode.getConfig());
    this._notifyListeners('ultraModeToggled', { active: isActive });
    return isActive;
  }

  /**
   * Run benchmark
   */
  async runBenchmark() {
    return await this.benchmark.run();
  }

  /**
   * Get current performance metrics
   */
  async getPerformanceMetrics() {
    const metrics = await this.getPerformanceMetricsRaw();
    return {
      fps: metrics.fps,
      avgFps: metrics.avgFps,
      minFps: metrics.minFps,
      maxFps: metrics.maxFps,
      frameTime: metrics.frameTime,
      ramUsage: await this.memoryOptimizer.getRamUsage(),
      temperature: await this.deviceDetector.getTemperature(),
      cpuLoad: this.cpuOptimizer.getCpuLoad(),
      isUltraMode: this.ultraMode.isActive(),
      enabledMods: this.modManager.getEnabledMods()
    };
  }

  /**
   * Raw metrics from underlying optimizers
   */
  getPerformanceMetricsRaw() {
    const ai = this.aiBoost;
    const fps = (typeof ai.getCurrentFps === 'function') ? ai.getCurrentFps() : 0;
    const avgFps = (typeof ai.getAverageFps === 'function') ? ai.getAverageFps() : fps;
    const minFps = (typeof ai.getMinFps === 'function') ? ai.getMinFps() : fps;
    const maxFps = (typeof ai.getMaxFps === 'function') ? ai.getMaxFps() : fps;
    const frameTime = (typeof ai.getFrameTime === 'function') ? ai.getFrameTime() : (fps > 0 ? 1000 / fps : 0);
    return { fps, avgFps, minFps, maxFps, frameTime };
  }

  /**
   * Register listener
   */
  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  /**
   * Remove listener
   */
  off(event, callback) {
    if (this.listeners[event]) {
      const index = this.listeners[event].indexOf(callback);
      if (index > -1) {
        this.listeners[event].splice(index, 1);
      }
    }
  }

  /**
   * Notify listeners
   */
  _notifyListeners(event, data = {}) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  /**
   * Get current FPS (from performance metrics)
   */
  getFps() {
    return this.getPerformanceMetricsRaw().fps;
  }

  /**
   * Get current RAM usage (MB)
   */
  async getRamUsage() {
    return await this.memoryOptimizer.getRamUsage();
  }

  /**
   * Get current temperature (C)
   */
  async getTemperature() {
    return await this.deviceDetector.getTemperature();
  }

  /**
   * Destroy engine and sub-optimizers
   */
  async destroy() {
    if (this.isInitialized) {
      if (typeof this.aiBoost.stopMonitoring === 'function') {
        await this.aiBoost.stopMonitoring();
      }
      if (typeof this.memoryOptimizer.destroy === 'function') {
        await this.memoryOptimizer.destroy();
      }
      if (typeof this.modManager.destroy === 'function') {
        await this.modManager.destroy();
      }
      if (this.nativeBridge.isAvailable) {
        await this.nativeBridge.shutdown();
      }
      this.isInitialized = false;
    }
  }

  /**
   * Get engine status
   */
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      isRunning: this.isRunning,
      device: this.deviceInfo,
      config: this.currentConfig,
      performance: this.getPerformanceMetrics()
    };
  }

  /**
   * Get JVM arguments for Minecraft launch
   * This integrates with LavaMinecraftModule.launchMinecraft()
   */
  getJvmArgsForLaunch() {
    const jvmConfig = this.currentConfig?.jvm || this.config.jvm;
    const heapMb = jvmConfig.heapSize?.defaultPercent 
      ? Math.round((this.deviceInfo?.memory?.available || 1024) * jvmConfig.heapSize.defaultPercent / 100)
      : 1024;
    
    const args = [
      `-Xmx${heapMb}m`,
      `-Xms${heapMb}m`,
      '-XX:+UseG1GC',
      '-XX:G1HeapRegionSize=4m',
      '-XX:MaxGCPauseMillis=20',
      '-XX:+UseStringDeduplication',
      '-XX:+UseNUMA',
      '-XX:ParallelGCThreads=2',
      '-XX:ConcGCThreads=1'
    ];

    // Add version-specific flags
    const version = '1.21.4'; // Default
    if (jvmConfig.versionFlags?.[version]) {
      args.push(...jvmConfig.versionFlags[version].extraFlags);
    }

    // Add device-specific flags
    if (this.deviceInfo?.device?.isRedmiA3) {
      args.push('-XX:MaxDirectMemorySize=128m');
      args.push('-XX:ReservedCodeCacheSize=64m');
    }

    return args;
  }

  /**
   * Get launch options for FCL
   */
  getLaunchOptions() {
    const renderConfig = this.currentConfig?.render || this.config.render;
    const chunkConfig = this.currentConfig?.chunk || this.config.chunk;
    const jvmArgs = this.getJvmArgsForLaunch();

    return {
      renderDistance: renderConfig.renderDistance?.base || 6,
      simulationDistance: renderConfig.simulationDistance?.base || 4,
      resolution: renderConfig.resolution?.base || 480,
      particles: renderConfig.particles?.enabled ? renderConfig.particles.maxCount : 0,
      jvmArgs: jvmArgs.join(' '),
      cpuThreads: this.currentConfig?.cpu?.maxWorkerThreads || 2
    };
  }
}

export default LavaEngine;
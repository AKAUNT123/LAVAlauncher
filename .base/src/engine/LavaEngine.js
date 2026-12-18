/**
 * LAVA Performance Engine — Main Engine
 * Coordinates all optimization subsystems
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
      getTemperature: () => this.deviceDetector._estimateTemperature(),
      optimizeForLowFps: async () => {
        await this.renderOptimizer.reduceResolution();
        await this.chunkOptimizer.reduceChunkLoad();
        await this.memoryOptimizer.optimizeForLowFps();
      },
      optimizeForHighFps: async () => {
        await this.renderOptimizer.increaseResolution();
        await this.chunkOptimizer.increaseChunkLoad();
        await this.memoryOptimizer.optimizeForHighFps();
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

    this._notifyListeners('initialized', {
      device: this.deviceInfo,
      config: this.currentConfig
    });

    console.log('[LAVA Engine] Initialized for', this.deviceInfo.device.model);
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
  getPerformanceMetrics() {
    const metrics = this.getPerformanceMetricsRaw();
    return {
      fps: metrics.fps,
      avgFps: metrics.avgFps,
      minFps: metrics.minFps,
      maxFps: metrics.maxFps,
      frameTime: metrics.frameTime,
      ramUsage: this.memoryOptimizer.getRamUsage(),
      temperature: this.deviceDetector._estimateTemperature(),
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
    return this.getPerformanceMetrics().fps;
  }

  /**
   * Get current RAM usage (MB)
   */
  getRamUsage() {
    return this.getPerformanceMetrics().ramUsage;
  }

  /**
   * Get current temperature (C)
   */
  getTemperature() {
    return this.getPerformanceMetrics().temperature;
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
}

export default LavaEngine;

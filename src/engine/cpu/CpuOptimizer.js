/**
 * LAVA Performance Engine — CPU Optimization
 * Manages CPU cores, thermal throttling, and background tasks
 * Uses NativeBridge for actual CPU control on Android
 */

import NativeBridge from '../NativeBridge.js';

class CpuOptimizer {
  constructor(config) {
    this.config = config;
    this.currentCpuLoad = 0;
    this.currentTemperature = 45;
    this.isInitialized = false;
    this.nativeBridge = NativeBridge;
  }

  /**
   * Initialize CPU optimization
   */
  async initialize() {
    this.isInitialized = true;
    
    // Initialize native bridge if available
    if (this.nativeBridge.isAvailable) {
      await this.nativeBridge.initialize();
    }
    
    console.log('[LAVA CPU] Initialized');
  }

  /**
   * Get core affinity recommendations
   */
  getCoreAffinity() {
    // Helio G36 has 4 Cortex-A53 cores
    // Use first 2 cores for best performance
    return [0, 1];
  }

  /**
   * Set core affinity via native bridge
   */
  async setCoreAffinity(cores) {
    this.config.coreAffinity = true;
    this.config.affinityCores = cores;
    
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const mask = cores.reduce((acc, core) => acc | (1 << core), 0);
      await this.nativeBridge.setCPUAffinity(mask);
      console.log('[LAVA CPU] Set core affinity via native:', cores);
      return true;
    }
    
    console.log('[LAVA CPU] Set core affinity (JS only):', cores);
    return false;
  }

  /**
   * Limit background tasks
   */
  limitBackgroundTasks(limit) {
    this.config.backgroundTaskLimit = limit;
  }

  /**
   * Enable thermal throttling
   */
  enableThermalThrottling() {
    this.config.thermalThrottling = true;
    this.config.temperatureThreshold = 75;
  }

  /**
   * Disable thermal throttling
   */
  disableThermalThrottling() {
    this.config.thermalThrottling = false;
  }

  /**
   * Enable power saving mode
   */
  enablePowerSavingMode() {
    this.config.powerSavingMode = true;
    this.config.governor = 'interactive';
  }

  /**
   * Disable power saving mode
   */
  disablePowerSavingMode() {
    this.config.powerSavingMode = false;
    this.config.governor = 'performance';
  }

  /**
   * Enable power saving mode (alias)
   */
  enablePowerSaving() {
    this.enablePowerSavingMode();
  }

  /**
   * Disable power saving mode (alias)
   */
  disablePowerSaving() {
    this.disablePowerSavingMode();
  }

  /**
   * Get current CPU load
   */
  getCpuLoad() {
    return this.currentCpuLoad;
  }

  /**
   * Set current CPU load
   */
  setCpuLoad(load) {
    this.currentCpuLoad = Math.max(0, Math.min(100, load));
  }

  /**
   * Get current temperature via native bridge
   */
  async getTemperature() {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const temp = await this.nativeBridge.getCPUTemperature();
      if (temp > 0) {
        this.currentTemperature = temp;
        return temp;
      }
    }
    return this.currentTemperature;
  }

  /**
   * Set current temperature
   */
  setTemperature(temp) {
    this.currentTemperature = Math.max(30, Math.min(90, temp));
  }

  /**
   * Check if thermal throttling is needed
   */
  async isThrottlingNeeded() {
    const temp = await this.getTemperature();
    return temp >= this.config.temperatureThreshold;
  }

  /**
   * Optimize for low FPS
   */
  async optimizeForLowFps() {
    this.limitBackgroundTasks(1);
    this.enablePowerSavingMode();
    this.enableThermalThrottling();
    
    // Apply via native bridge
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      await this.nativeBridge.setProcessPriority(10); // Higher nice = lower priority
    }
    
    console.log('[LAVA CPU] Optimized for low FPS');
  }

  /**
   * Optimize for high FPS
   */
  async optimizeForHighFps() {
    this.limitBackgroundTasks(2);
    this.disablePowerSavingMode();
    this.disableThermalThrottling();
    
    // Apply via native bridge
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      await this.nativeBridge.setProcessPriority(0); // Normal priority
    }
    
    console.log('[LAVA CPU] Optimized for high FPS');
  }

  /**
   * Get current config
   */
  getConfig() {
    return {
      coreAffinity: this.config.coreAffinity,
      affinityCores: this.config.affinityCores,
      backgroundTaskLimit: this.config.backgroundTaskLimit,
      temperatureThreshold: this.config.temperatureThreshold,
      thermalThrottling: this.config.thermalThrottling,
      powerSavingMode: this.config.powerSavingMode,
      governor: this.config.governor
    };
  }

  /**
   * Get default config
   */
  getDefaultConfig() {
    return {
      coreAffinity: this.config.coreAffinity,
      affinityCores: this.config.affinityCores,
      backgroundTaskLimit: this.config.backgroundTaskLimit,
      temperatureThreshold: this.config.temperatureThreshold,
      thermalThrottling: this.config.thermalThrottling,
      powerSavingMode: this.config.powerSavingMode,
      governor: this.config.governor
    };
  }

  /**
   * Apply config
   */
  async applyConfig(config) {
    if (config.coreAffinity !== undefined) {
      this.config.coreAffinity = config.coreAffinity;
    }
    if (config.affinityCores !== undefined) {
      await this.setCoreAffinity(config.affinityCores);
    }
    if (config.backgroundTaskLimit !== undefined) {
      this.config.backgroundTaskLimit = config.backgroundTaskLimit;
    }
    if (config.temperatureThreshold !== undefined) {
      this.config.temperatureThreshold = config.temperatureThreshold;
    }
    if (config.thermalThrottling !== undefined) {
      this.config.thermalThrottling = config.thermalThrottling;
    }
    if (config.powerSavingMode !== undefined) {
      this.config.powerSavingMode = config.powerSavingMode;
    }
    if (config.governor !== undefined) {
      this.config.governor = config.governor;
    }
  }
}

export default CpuOptimizer;
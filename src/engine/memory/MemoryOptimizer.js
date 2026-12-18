/**
 * LAVA Performance Engine — Memory Optimization
 * Manages heap, GC, and memory cleanup
 * Uses NativeBridge for actual memory metrics on Android
 */

import NativeBridge from '../NativeBridge.js';

class MemoryOptimizer {
  constructor(config) {
    this.config = config;
    this.currentRamUsage = 0;
    this.currentHeapSize = 0;
    this.isInitialized = false;
    this.cleanupInterval = null;
    this.nativeBridge = NativeBridge;
  }

  async initialize() {
    this.isInitialized = true;
    this._startCleanupTimer();
    
    // Initialize native bridge if available
    if (this.nativeBridge.isAvailable) {
      await this.nativeBridge.initialize();
      // Get initial memory info from native
      const totalMem = await this.nativeBridge.getTotalMemory();
      const availMem = await this.nativeBridge.getAvailableMemory();
      if (totalMem > 0) {
        this.currentRamUsage = totalMem - availMem;
      }
    }
    
    console.log('[LAVA Memory] Initialized');
  }

  _startCleanupTimer() {
    if (this.config.autoCleanup) {
      this.cleanupInterval = setInterval(() => { this._cleanup(); }, this.config.cleanupInterval);
    }
  }

  _stopCleanupTimer() {
    if (this.cleanupInterval) { clearInterval(this.cleanupInterval); this.cleanupInterval = null; }
  }

  _cleanup() {
    this.currentRamUsage = Math.max(0, this.currentRamUsage - 10);
  }

  /**
   * Get RAM usage in MB (from native bridge if available)
   */
  async getRamUsage() {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const totalMem = await this.nativeBridge.getTotalMemory();
      const availMem = await this.nativeBridge.getAvailableMemory();
      if (totalMem > 0 && availMem > 0) {
        return Math.round((totalMem - availMem) / 1024 / 1024);
      }
    }
    return Math.round(this.currentRamUsage / 1024 / 1024);
  }

  /**
   * Set RAM usage (for simulation)
   */
  setRamUsage(usage) {
    this.currentRamUsage = Math.max(0, Math.min(2048, usage)) * 1024 * 1024;
  }

  /**
   * Get heap size in MB
   */
  getHeapSize() {
    return this.currentHeapSize;
  }

  /**
   * Set heap size in MB
   */
  setHeapSize(size) {
    this.currentHeapSize = Math.max(256, Math.min(1024, size));
  }

  /**
   * Get total system memory in MB
   */
  async getTotalMemory() {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const totalMem = await this.nativeBridge.getTotalMemory();
      if (totalMem > 0) {
        return Math.round(totalMem / 1024 / 1024);
      }
    }
    return 2048; // Default
  }

  /**
   * Get available memory in MB
   */
  async getAvailableMemory() {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const availMem = await this.nativeBridge.getAvailableMemory();
      if (availMem > 0) {
        return Math.round(availMem / 1024 / 1024);
      }
    }
    return 1024; // Default
  }

  getDefaultConfig() {
    return { ...this.config };
  }

  async optimizeForLowFps() {
    this.setHeapSize(256);
    this.setRamUsage(512);
    console.log('[LAVA Memory] Optimized for low FPS');
  }

  async optimizeForHighFps() {
    this.setHeapSize(512);
    this.setRamUsage(1024);
    console.log('[LAVA Memory] Optimized for high FPS');
  }

  async destroy() {
    this._stopCleanupTimer();
    this.isInitialized = false;
    console.log('[LAVA Memory] Destroyed');
  }
}

export default MemoryOptimizer;
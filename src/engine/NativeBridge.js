/**
 * LAVA Performance Engine — Native Bridge
 * Wrapper around React Native's NativeModules.LavaNative
 */

import { NativeModules, Platform } from 'react-native';

const { LavaNative } = NativeModules;

class NativeBridge {
  constructor() {
    this.isAvailable = !!(LavaNative && Platform.OS === 'android');
    this.initialized = false;
  }

  /**
   * Initialize native bridge
   */
  async initialize() {
    if (!this.isAvailable) {
      console.warn('[NativeBridge] Not available on this platform');
      return false;
    }

    try {
      const result = await LavaNative.initialize();
      this.initialized = result;
      console.log('[NativeBridge] Initialized:', this.initialized);
      return this.initialized;
    } catch (error) {
      console.error('[NativeBridge] Initialization failed:', error);
      return false;
    }
  }

  /**
   * Shutdown native bridge
   */
  async shutdown() {
    if (!this.isAvailable || !this.initialized) return;
    
    try {
      await LavaNative.shutdown();
      this.initialized = false;
      console.log('[NativeBridge] Shutdown');
    } catch (error) {
      console.error('[NativeBridge] Shutdown failed:', error);
    }
  }

  /**
   * Get native version
   */
  async getVersion() {
    if (!this.isAvailable) return 'Native bridge not available';
    try {
      return await LavaNative.getNativeVersion();
    } catch (error) {
      console.error('[NativeBridge] getVersion failed:', error);
      return 'Error';
    }
  }

  /**
   * Get CPU temperature in Celsius
   */
  async getCPUTemperature() {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getCPUTemperature();
    } catch (error) {
      console.error('[NativeBridge] getCPUTemperature failed:', error);
      return -1;
    }
  }

  /**
   * Get available memory in bytes
   */
  async getAvailableMemory() {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getAvailableMemory();
    } catch (error) {
      console.error('[NativeBridge] getAvailableMemory failed:', error);
      return -1;
    }
  }

  /**
   * Get total memory in bytes
   */
  async getTotalMemory() {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getTotalMemory();
    } catch (error) {
      console.error('[NativeBridge] getTotalMemory failed:', error);
      return -1;
    }
  }

  /**
   * Get CPU core count
   */
  async getCPUCoreCount() {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getCPUCoreCount();
    } catch (error) {
      console.error('[NativeBridge] getCPUCoreCount failed:', error);
      return -1;
    }
  }

  /**
   * Get CPU frequencies in MHz
   */
  async getCPUFrequencies() {
    if (!this.isAvailable) return [];
    try {
      return await LavaNative.getCPUFrequencies();
    } catch (error) {
      console.error('[NativeBridge] getCPUFrequencies failed:', error);
      return [];
    }
  }

  /**
   * Set CPU affinity mask
   */
  async setCPUAffinity(mask) {
    if (!this.isAvailable) return;
    try {
      await LavaNative.setCPUAffinity(mask);
    } catch (error) {
      console.error('[NativeBridge] setCPUAffinity failed:', error);
    }
  }

  /**
   * Get current CPU affinity mask
   */
  async getCPUAffinity() {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getCPUAffinity();
    } catch (error) {
      console.error('[NativeBridge] getCPUAffinity failed:', error);
      return -1;
    }
  }

  /**
   * Set thread priority
   */
  async setThreadPriority(tid, priority) {
    if (!this.isAvailable) return;
    try {
      await LavaNative.setThreadPriority(tid, priority);
    } catch (error) {
      console.error('[NativeBridge] setThreadPriority failed:', error);
    }
  }

  /**
   * Get thread priority
   */
  async getThreadPriority(tid) {
    if (!this.isAvailable) return 0;
    try {
      return await LavaNative.getThreadPriority(tid);
    } catch (error) {
      console.error('[NativeBridge] getThreadPriority failed:', error);
      return 0;
    }
  }

  /**
   * Set process priority (nice value)
   */
  async setProcessPriority(priority) {
    if (!this.isAvailable) return;
    try {
      await LavaNative.setProcessPriority(priority);
    } catch (error) {
      console.error('[NativeBridge] setProcessPriority failed:', error);
    }
  }

  /**
   * Get memory info
   * type: 0=total, 1=free, 2=available, 3=buffers, 4=cached
   */
  async getMemoryInfo(type) {
    if (!this.isAvailable) return -1;
    try {
      return await LavaNative.getMemoryInfo(type);
    } catch (error) {
      console.error('[NativeBridge] getMemoryInfo failed:', error);
      return -1;
    }
  }

  /**
   * Check if native libraries are loaded
   */
  async areNativeLibrariesLoaded() {
    if (!this.isAvailable) return false;
    try {
      return await LavaNative.areNativeLibrariesLoaded();
    } catch (error) {
      console.error('[NativeBridge] areNativeLibrariesLoaded failed:', error);
      return false;
    }
  }

  /**
   * Get loaded library paths (for debugging)
   */
  async getLoadedLibraryPaths() {
    if (!this.isAvailable) return 'Native bridge not available';
    try {
      return await LavaNative.getLoadedLibraryPaths();
    } catch (error) {
      console.error('[NativeBridge] getLoadedLibraryPaths failed:', error);
      return 'Error';
    }
  }

  /**
   * Get all system info at once
   */
  async getSystemInfo() {
    if (!this.isAvailable) return null;
    
    try {
      const [
        cpuTemp,
        availableMem,
        totalMem,
        coreCount,
        frequencies,
        affinity,
        memInfo
      ] = await Promise.all([
        this.getCPUTemperature(),
        this.getAvailableMemory(),
        this.getTotalMemory(),
        this.getCPUCoreCount(),
        this.getCPUFrequencies(),
        this.getCPUAffinity(),
        Promise.all([
          this.getMemoryInfo(0), // total
          this.getMemoryInfo(1), // free
          this.getMemoryInfo(2), // available
          this.getMemoryInfo(3), // buffers
          this.getMemoryInfo(4)  // cached
        ])
      ]);

      return {
        cpuTemperature: cpuTemp,
        availableMemory: availableMem,
        totalMemory: totalMem,
        cpuCoreCount: coreCount,
        cpuFrequencies: frequencies,
        cpuAffinity: affinity,
        memory: {
          total: memInfo[0],
          free: memInfo[1],
          available: memInfo[2],
          buffers: memInfo[3],
          cached: memInfo[4]
        }
      };
    } catch (error) {
      console.error('[NativeBridge] getSystemInfo failed:', error);
      return null;
    }
  }
}

// Export singleton instance
export default new NativeBridge();
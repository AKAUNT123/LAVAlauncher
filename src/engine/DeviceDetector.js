/**
 * LAVA Performance Engine — Device Detector
 * Detects device hardware, CPU, RAM, GPU for optimization
 * Uses NativeBridge for actual device metrics on Android
 */

import NativeBridge from './NativeBridge.js';

class DeviceDetector {
  constructor() {
    this.deviceInfo = null;
    this.cpuInfo = null;
    this.memoryInfo = null;
    this.gpuInfo = null;
    this.temperature = null;
    this.cores = [];
    this.nativeBridge = NativeBridge;
  }

  /**
   * Detect device hardware information
   * Uses native bridge on Android for accurate metrics
   */
  async detect() {
    // Try native bridge first
    if (this.nativeBridge.isAvailable) {
      await this.nativeBridge.initialize();
      const systemInfo = await this.nativeBridge.getSystemInfo();
      
      if (systemInfo) {
        this.deviceInfo = await this._detectDevice();
        this.cpuInfo = await this._detectCpu(systemInfo);
        this.memoryInfo = await this._detectMemory(systemInfo);
        this.gpuInfo = await this._detectGpu();
        
        return {
          device: this.deviceInfo,
          cpu: this.cpuInfo,
          memory: this.memoryInfo,
          gpu: this.gpuInfo,
          native: systemInfo
        };
      }
    }
    
    // Fallback to JavaScript detection
    this.deviceInfo = await this._detectDevice();
    this.cpuInfo = await this._detectCpu();
    this.memoryInfo = await this._detectMemory();
    this.gpuInfo = await this._detectGpu();
    
    return {
      device: this.deviceInfo,
      cpu: this.cpuInfo,
      memory: this.memoryInfo,
      gpu: this.gpuInfo
    };
  }

  /**
   * Detect device model and specs
   */
  async _detectDevice() {
    const userAgent = navigator.userAgent || '';
    const platform = navigator.platform || '';
    
    // Check for Xiaomi Redmi A3
    const isRedmiA3 = userAgent.includes('Redmi A3') || 
                      userAgent.includes('RedmiA3') ||
                      userAgent.includes('23090RAPE8');
    
    // Check for MediaTek Helio G36
    const isHelioG36 = userAgent.includes('Helio G36') || 
                       userAgent.includes('MT6769') ||
                       userAgent.includes('MT6769T');
    
    return {
      model: isRedmiA3 ? 'Xiaomi Redmi A3' : 'Unknown',
      isRedmiA3: isRedmiA3,
      isHelioG36: isHelioG36,
      userAgent: userAgent,
      platform: platform,
      isAndroid: userAgent.includes('Android'),
      isMobile: /Mobi|Android|iPhone|iPad/i.test(userAgent),
      screenResolution: {
        width: window.screen.width,
        height: window.screen.height,
        density: window.devicePixelRatio
      },
      isGoEdition: userAgent.includes('Go') || userAgent.includes('go_edition')
    };
  }

  /**
   * Detect CPU information
   * Uses native data when available
   */
  async _detectCpu(nativeInfo = null) {
    let cores = 4; // Default for Helio G36
    let architecture = 'arm64';
    
    // Use native data if available
    if (nativeInfo?.cpuCoreCount) {
      cores = nativeInfo.cpuCoreCount;
    } else if (navigator.hardwareConcurrency) {
      cores = navigator.hardwareConcurrency;
    }
    
    // Check for ARM architecture
    if (navigator.userAgent.includes('ARM') || navigator.userAgent.includes('arm')) {
      architecture = 'arm64';
    }
    
    return {
      cores: cores,
      architecture: architecture,
      isHelioG36: this.deviceInfo?.isHelioG36,
      isRedmiA3: this.deviceInfo?.isRedmiA3,
      estimatedPerfScore: this._estimatePerfScore(),
      native: nativeInfo ? {
        frequencies: nativeInfo.cpuFrequencies,
        affinity: nativeInfo.cpuAffinity,
        temperature: nativeInfo.cpuTemperature
      } : null
    };
  }

  /**
   * Estimate performance score based on device
   */
  _estimatePerfScore() {
    if (this.deviceInfo?.isRedmiA3 && this.deviceInfo?.isHelioG36) {
      return 25; // Low-end score (0-100)
    }
    if (this.deviceInfo?.isRedmiA3) {
      return 30;
    }
    return 50; // Default
  }

  /**
   * Detect memory information
   * Uses native data when available
   */
  async _detectMemory(nativeInfo = null) {
    let totalRam = 2048; // Default for Redmi A3
    let availableRam = 1024;
    
    // Use native data if available
    if (nativeInfo?.memory) {
      totalRam = Math.round(nativeInfo.memory.total / 1024 / 1024);
      availableRam = Math.round(nativeInfo.memory.available / 1024 / 1024);
    } else {
      // Try to get device memory
      if (navigator.deviceMemory) {
        totalRam = navigator.deviceMemory * 1024; // Convert GB to MB
      }
      
      // Try to get available memory
      if (performance.memory) {
        availableRam = Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024);
      }
    }
    
    return {
      total: totalRam,
      available: availableRam,
      isLowEnd: totalRam <= 2048,
      isMediumEnd: totalRam > 2048 && totalRam <= 4096,
      isHighEnd: totalRam > 4096,
      native: nativeInfo?.memory || null
    };
  }

  /**
   * Detect GPU information
   */
  async _detectGpu() {
    const gl = document.createElement('canvas').getContext('webgl') || 
               document.createElement('canvas').getContext('experimental-webgl');
    
    let gpuName = 'Unknown';
    let maxTextureSize = 2048;
    let maxViewportSize = 2048;
    
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        gpuName = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'Unknown';
      }
      maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      maxViewportSize = gl.getParameter(gl.MAX_VIEWPORT_DIMS)[0];
    }
    
    return {
      name: gpuName,
      isMaliG52: gpuName.includes('Mali-G52') || gpuName.includes('Mali-G52'),
      maxTextureSize: maxTextureSize,
      maxViewportSize: maxViewportSize,
      isWebGL2: !!document.createElement('canvas').getContext('webgl2'),
      isLowEndGpu: gpuName.includes('Mali') && !gpuName.includes('G7') && !gpuName.includes('G8')
    };
  }

  /**
   * Get current temperature
   * Uses native bridge for accurate reading
   */
  async getTemperature() {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      return await this.nativeBridge.getCPUTemperature();
    }
    
    // Fallback: estimate based on usage
    return this._estimateTemperature();
  }

  /**
   * Estimate temperature based on CPU usage
   */
  _estimateTemperature() {
    // Base temperature for Helio G36
    let baseTemp = 45;
    
    // Add estimated load
    if (this.cpuInfo?.cores > 0) {
      baseTemp += 10; // Approximate load
    }
    
    return Math.min(baseTemp, 85); // Cap at 85°C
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
   * Get recommended JVM flags based on device
   */
  getJvmFlags() {
    const flags = [
      '-Xms256m',
      '-Xmx512m',
      '-XX:+UseG1GC',
      '-XX:G1HeapRegionSize=4m',
      '-XX:MaxGCPauseMillis=20',
      '-XX:+UseStringDeduplication',
      '-XX:+UseNUMA',
      '-XX:ParallelGCThreads=2',
      '-XX:ConcGCThreads=1'
    ];
    
    // Add device-specific flags
    if (this.deviceInfo?.isRedmiA3) {
      flags.push('-XX:MaxDirectMemorySize=128m');
      flags.push('-XX:ReservedCodeCacheSize=64m');
    }
    
    return flags;
  }

  /**
   * Get recommended render settings
   */
  getRenderSettings() {
    return {
      resolution: 480,
      renderDistance: 6,
      simulationDistance: 4,
      particles: true,
      clouds: false,
      animations: true,
      smoothLighting: true,
      ambientOcclusion: false,
      shadows: false
    };
  }

  /**
   * Apply CPU affinity via native bridge
   */
  async applyCPUAffinity(cores) {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      const mask = cores.reduce((acc, core) => acc | (1 << core), 0);
      await this.nativeBridge.setCPUAffinity(mask);
      return true;
    }
    return false;
  }

  /**
   * Set process priority via native bridge
   */
  async setProcessPriority(priority) {
    if (this.nativeBridge.isAvailable && this.nativeBridge.initialized) {
      await this.nativeBridge.setProcessPriority(priority);
      return true;
    }
    return false;
  }
}

export default DeviceDetector;
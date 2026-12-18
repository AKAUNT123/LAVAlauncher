class AiBoost {
  constructor(config) {
    this.config = config;
    this.currentFps = 0;
    this.currentRamUsage = 0;
    this.currentTemperature = 0;
    this.isInitialized = false;
    this.monitorInterval = null;
  }
  async initialize() {
    this.isInitialized = true;
    this._startMonitoring();
    console.log('[LAVA AiBoost] Initialized');
  }
  _startMonitoring() {
    this.monitorInterval = setInterval(() => { this._monitor(); }, this.config.monitorInterval);
  }
  _stopMonitoring() {
    if (this.monitorInterval) { clearInterval(this.monitorInterval); this.monitorInterval = null; }
  }
  _monitor() {
    this.currentFps = this.config.getFps();
    this.currentRamUsage = this.config.getRamUsage();
    this.currentTemperature = this.config.getTemperature();
    this._optimize();
  }
  _optimize() {
    if (this.currentFps < 30) {
      this.config.optimizeForLowFps();
    } else if (this.currentFps > 50) {
      this.config.optimizeForHighFps();
    }
  }
  getCurrentFps() {
    return this.currentFps;
  }
  getCurrentRamUsage() {
    return this.currentRamUsage;
  }
  getCurrentTemperature() {
    return this.currentTemperature;
  }
  async destroy() {
    this._stopMonitoring();
    this.isInitialized = false;
    console.log('[LAVA AiBoost] Destroyed');
  }
}

export default AiBoost;

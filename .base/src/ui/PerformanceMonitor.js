class PerformanceMonitor {
  constructor(config) {
    this.config = config;
    this.interval = null;
  }
  start() {
    this.interval = setInterval(() => {
      const fps = this.config.getFps();
      const ram = this.config.getRamUsage();
      const temp = this.config.getTemperature();
      const renderDistance = this.config.renderOptimizer.getRenderDistance();
      const chunks = this.config.chunkOptimizer.getLoadedChunks();
      const ultraMode = this.config.ultraMode.isEnabled();
      this.config.enginePanel.updateMetrics(fps, ram, temp, renderDistance, chunks, ultraMode);
    }, 1000);
  }
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}
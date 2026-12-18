class FpsBenchmark {
  constructor(config) {
    this.config = config;
    this.results = [];
  }
  async initialize() {
    console.log('[LAVA FpsBenchmark] Initialized');
  }

  async runBenchmark(duration = 30) {
    console.log('[LAVA FpsBenchmark] Starting benchmark for', duration, 'seconds');
    const startTime = Date.now();
    let fpsSum = 0;
    let fpsCount = 0;
    const interval = setInterval(() => {
      const fps = this.config.getFps();
      fpsSum += fps;
      fpsCount++;
      if (Date.now() - startTime >= duration * 1000) {
        clearInterval(interval);
        const avgFps = fpsSum / fpsCount;
        const result = {
          avgFps: avgFps,
          minFps: this.config.getMinFps(),
          maxFps: this.config.getMaxFps(),
          timestamp: new Date().toISOString()
        };
        this.results.push(result);
        console.log('[LAVA FpsBenchmark] Benchmark complete:', result);
      }
    }, 1000);
  }
  getResults() {
    return this.results;
  }
  clearResults() {
    this.results = [];
  }
}

export default FpsBenchmark;

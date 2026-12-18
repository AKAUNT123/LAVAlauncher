class BenchmarkPanel {
  constructor(container) {
    this.container = container;
    this.panel = document.createElement('div');
    this.panel.className = 'lava-benchmark-panel';
    this.panel.innerHTML = `
      <div class="lava-panel-header">
        <h2>Benchmark</h2>
        <button class="lava-btn lava-btn-primary" id="lava-benchmark-run-btn">Run Benchmark</button>
      </div>
      <div class="lava-panel-body">
        <div class="lava-benchmark-results" id="lava-benchmark-results">
          <p>No benchmarks run yet.</p>
        </div>
      </div>
    `;
    this.container.appendChild(this.panel);
    this._bindEvents();
  }
  _bindEvents() {
    document.getElementById('lava-benchmark-run-btn').addEventListener('click', () => {
      this.config.runBenchmark(30);
    });
  }
  updateResults(results) {
    const container = document.getElementById('lava-benchmark-results');
    if (results.length === 0) {
      container.innerHTML = '<p>No benchmarks run yet.</p>';
    } else {
      container.innerHTML = results.map(result => `
        <div class="lava-benchmark-result">
          <p>Avg FPS: ${result.avgFps.toFixed(1)}</p>
          <p>Min FPS: ${result.minFps}</p>
          <p>Max FPS: ${result.maxFps}</p>
          <p>Timestamp: ${result.timestamp}</p>
        </div>
      `).join('');
    }
  }
}
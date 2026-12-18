class EnginePanel {
  constructor(container) {
    this.container = container;
    this.panel = document.createElement('div');
    this.panel.className = 'lava-engine-panel';
    this.panel.innerHTML = `
      <div class="lava-panel-header">
        <h2>LAVA Performance Engine</h2>
        <button class="lava-btn lava-btn-primary" id="lava-start-btn">Start</button>
        <button class="lava-btn lava-btn-secondary" id="lava-stop-btn">Stop</button>
      </div>
      <div class="lava-panel-body">
        <div class="lava-metric">
          <span class="lava-metric-label">FPS:</span>
          <span class="lava-metric-value" id="lava-fps-value">0</span>
        </div>
        <div class="lava-metric">
          <span class="lava-metric-label">RAM:</span>
          <span class="lava-metric-value" id="lava-ram-value">0 MB</span>
        </div>
        <div class="lava-metric">
          <span class="lava-metric-label">Temperature:</span>
          <span class="lava-metric-value" id="lava-temp-value">0°C</span>
        </div>
        <div class="lava-metric">
          <span class="lava-metric-label">Render Distance:</span>
          <span class="lava-metric-value" id="lava-render-distance-value">10</span>
        </div>
        <div class="lava-metric">
          <span class="lava-metric-label">Chunks Loaded:</span>
          <span class="lava-metric-value" id="lava-chunks-value">0</span>
        </div>
        <div class="lava-metric">
          <span class="lava-metric-label">Ultra Mode:</span>
          <span class="lava-metric-value" id="lava-ultra-mode-value">Off</span>
        </div>
      </div>
    `;
    this.container.appendChild(this.panel);
    this._bindEvents();
  }
  _bindEvents() {
    document.getElementById('lava-start-btn').addEventListener('click', () => {
      this.config.start();
    });
    document.getElementById('lava-stop-btn').addEventListener('click', () => {
      this.config.stop();
    });
  }
  updateMetrics(fps, ram, temp, renderDistance, chunks, ultraMode) {
    document.getElementById('lava-fps-value').textContent = fps;
    document.getElementById('lava-ram-value').textContent = ram + ' MB';
    document.getElementById('lava-temp-value').textContent = temp + '°C';
    document.getElementById('lava-render-distance-value').textContent = renderDistance;
    document.getElementById('lava-chunks-value').textContent = chunks;
    document.getElementById('lava-ultra-mode-value').textContent = ultraMode ? 'On' : 'Off';
  }
}
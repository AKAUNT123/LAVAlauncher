class SettingsPanel {
  constructor(container) {
    this.container = container;
    this.panel = document.createElement('div');
    this.panel.className = 'lava-settings-panel';
    this.panel.innerHTML = `
      <div class="lava-panel-header">
        <h2>Settings</h2>
      </div>
      <div class="lava-panel-body">
        <div class="lava-setting">
          <label for="lava-render-distance">Render Distance:</label>
          <input type="range" id="lava-render-distance" min="3" max="10" value="10">
          <span id="lava-render-distance-value">10</span>
        </div>
        <div class="lava-setting">
          <label for="lava-simulation-distance">Simulation Distance:</label>
          <input type="range" id="lava-simulation-distance" min="2" max="8" value="8">
          <span id="lava-simulation-distance-value">8</span>
        </div>
        <div class="lava-setting">
          <label for="lava-max-chunks">Max Chunks:</label>
          <input type="range" id="lava-max-chunks" min="16" max="128" value="64" step="16">
          <span id="lava-max-chunks-value">64</span>
        </div>
        <div class="lava-setting">
          <label for="lava-heap-size">Heap Size (MB):</label>
          <input type="range" id="lava-heap-size" min="256" max="1024" value="512" step="64">
          <span id="lava-heap-size-value">512</span>
        </div>
        <div class="lava-setting">
          <label for="lava-ultra-mode">Ultra Mode:</label>
          <input type="checkbox" id="lava-ultra-mode">
        </div>
      </div>
    `;
    this.container.appendChild(this.panel);
    this._bindEvents();
  }
  _bindEvents() {
    document.getElementById('lava-render-distance').addEventListener('input', (e) => {
      this.config.renderOptimizer.setRenderDistance(parseInt(e.target.value));
      document.getElementById('lava-render-distance-value').textContent = e.target.value;
    });
    document.getElementById('lava-simulation-distance').addEventListener('input', (e) => {
      this.config.renderOptimizer.setSimulationDistance(parseInt(e.target.value));
      document.getElementById('lava-simulation-distance-value').textContent = e.target.value;
    });
    document.getElementById('lava-max-chunks').addEventListener('input', (e) => {
      this.config.chunkOptimizer.setMaxLoadedChunks(parseInt(e.target.value));
      document.getElementById('lava-max-chunks-value').textContent = e.target.value;
    });
    document.getElementById('lava-heap-size').addEventListener('input', (e) => {
      this.config.jvmOptimizer.setHeapSize(parseInt(e.target.value));
      document.getElementById('lava-heap-size-value').textContent = e.target.value;
    });
    document.getElementById('lava-ultra-mode').addEventListener('change', (e) => {
      this.config.ultraMode.toggle();
    });
  }
}
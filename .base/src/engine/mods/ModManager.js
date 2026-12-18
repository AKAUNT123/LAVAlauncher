class ModManager {
  constructor(config) {
    this.config = config;
    this.installedMods = [];
    this.isInitialized = false;
  }
  async initialize() {
    this.isInitialized = true;
    this._loadInstalledMods();
    console.log('[LAVA ModManager] Initialized');
  }
  _loadInstalledMods() {
    this.installedMods = this.config.modCompatibility.getCompatibleMods();
    console.log('[LAVA ModManager] Loaded mods:', this.installedMods);
  }
  getInstalledMods() {
    return this.installedMods;
  }
  getEnabledMods() {
    return this.installedMods;
  }
  getDefaultConfig() {
    return { ...this.config };
  }
  isModInstalled(modName) {
    return this.installedMods.includes(modName);
  }
  async installMod(modName) {
    if (!this.isModInstalled(modName)) {
      this.installedMods.push(modName);
      console.log('[LAVA ModManager] Installed mod:', modName);
    }
  }
  async uninstallMod(modName) {
    const index = this.installedMods.indexOf(modName);
    if (index !== -1) {
      this.installedMods.splice(index, 1);
      console.log('[LAVA ModManager] Uninstalled mod:', modName);
    }
  }
  async destroy() {
    this.isInitialized = false;
    console.log('[LAVA ModManager] Destroyed');
  }
}

export default ModManager;

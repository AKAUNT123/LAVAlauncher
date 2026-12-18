class ModCompatibility {
  constructor(config) {
    this.config = config;
    this.compatibleMods = [
      'Sodium', 'Lithium', 'FerriteCore', 'ImmediatelyFast',
      'Entity Culling', 'ModernFix', 'More Culling', 'Enhanced Block Entities'
    ];
    this.version = '1.21.4';
  }
  async initialize() {
    console.log('[LAVA ModCompatibility] Initialized');
  }

  getCompatibleMods() {
    return this.compatibleMods;
  }
  isModCompatible(modName) {
    return this.compatibleMods.includes(modName);
  }
  setVersion(version) {
    this.version = version;
    console.log('[LAVA ModCompatibility] Version set to:', version);
  }
  getVersion() {
    return this.version;
  }
}

export default ModCompatibility;

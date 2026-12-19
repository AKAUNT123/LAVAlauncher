import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Slider,
  Switch,
  Alert,
  Platform,
  NativeModules,
  ActivityIndicator,
} from 'react-native';
import { DeviceDetector } from './src/engine/DeviceDetector';
import { LavaEngine } from './src/engine/LavaEngine';
import { CONFIG } from './src/engine/config';

const App = () => {
  const [fps, setFps] = useState(0);
  const [ramUsage, setRamUsage] = useState(0);
  const [temperature, setTemperature] = useState(0);
  const [renderDistance, setRenderDistance] = useState(6);
  const [simulationDistance, setSimulationDistance] = useState(4);
  const [chunksLoaded, setChunksLoaded] = useState(64);
  const [ultraMode, setUltraMode] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(false);

  const deviceDetector = new DeviceDetector(CONFIG);
  const lavaEngine = new LavaEngine(CONFIG);

  useEffect(() => {
    const mod = NativeModules.LavaMinecraftModule;
    if (mod && mod.getLavaBoostSettings) {
      const profileName = (CONFIG.profiles && CONFIG.profiles.SMART_AUTO) ? 'SMART_AUTO' : null;
      mod.getLavaBoostSettings(CONFIG.ramMb || 2048, CONFIG.cpuCores || 4, profileName, CONFIG.selectedVersion || "1.21.4").then((s) => {
        if (s) {
          setRenderDistance(s.renderDistance || 6);
          setSimulationDistance(s.simulationDistance || 4);
          setChunksLoaded(s.chunkLoadLimit || 64);
        }
      });
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      await deviceDetector.initialize();
      await lavaEngine.initialize();
      setIsRunning(true);
      setLoading(false);
    };
    initialize();
    return () => {
      lavaEngine.destroy();
    };
  }, []);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setFps(lavaEngine.getFps());
        setRamUsage(lavaEngine.getRamUsage());
        setTemperature(lavaEngine.getTemperature());
        setRenderDistance(lavaEngine.renderOptimizer.getRenderDistance());
        setChunksLoaded(lavaEngine.chunkOptimizer.getMaxLoadedChunks());
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  const handleStart = async () => {
    setLoading(true);
    try {
      await lavaEngine.start();
      setIsRunning(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to start: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async () => {
    setLoading(true);
    try {
      await lavaEngine.stop();
      setIsRunning(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to stop: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleUltraMode = async () => {
    try {
      const isUltra = await lavaEngine.toggleUltraMode();
      setUltraMode(isUltra);
    } catch (error) {
      Alert.alert('Error', 'Failed to toggle ultra mode: ' + error.message);
    }
  };

  const setProfile = async (profileName) => {
    try {
      await lavaEngine.applyConfig({
        ...lavaEngine.currentConfig,
        profile: profileName
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to set profile: ' + error.message);
    }
  };

  const handleLaunchMinecraft = async () => {
    setLoading(true);
    try {
      const mod = NativeModules.LavaMinecraftModule;
      if (mod && mod.launchMinecraft) {
        await mod.launchMinecraft('1.21.4');
      }
    } catch (error) {
      Alert.alert('Launch Error', String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleRenderDistanceChange = async (value) => {
    try {
      await lavaEngine.renderOptimizer.setRenderDistance(value);
      setRenderDistance(value);
    } catch (error) {
      Alert.alert('Error', 'Failed to change render distance: ' + error.message);
    }
  };

  const handleSimulationDistanceChange = async (value) => {
    try {
      await lavaEngine.renderOptimizer.setSimulationDistance(value);
      setSimulationDistance(value);
    } catch (error) {
      Alert.alert('Error', 'Failed to change simulation distance: ' + error.message);
    }
  };

  const handleMaxChunksChange = async (value) => {
    try {
      await lavaEngine.chunkOptimizer.setMaxLoadedChunks(value);
      setChunksLoaded(value);
    } catch (error) {
      Alert.alert('Error', 'Failed to change max chunks: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>LAVA Launcher</Text>
          <Text style={styles.subtitle}>Optimize Minecraft Java Edition for Redmi A3</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Engine Status</Text>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>FPS:</Text>
            <Text style={styles.statusValue}>{fps}</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>RAM:</Text>
            <Text style={styles.statusValue}>{ramUsage} MB</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Temp:</Text>
            <Text style={styles.statusValue}>{temperature}°C</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Render Dist:</Text>
            <Text style={styles.statusValue}>{renderDistance}</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Sim Dist:</Text>
            <Text style={styles.statusValue}>{simulationDistance}</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Chunks:</Text>
            <Text style={styles.statusValue}>{chunksLoaded}</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Mode:</Text>
            <View style={styles.modeSwitch}>
              <Text style={styles.modeLabel}>{ultraMode ? 'ULTRA' : 'BALANCED'}</Text>
              <Switch
                value={ultraMode}
                onValueChange={handleToggleUltraMode}
                trackColor={{ false: '#767577', true: '#e94560' }}
                thumbColor={ultraMode ? '#e94560' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsPanel}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Render Distance:</Text>
              <Slider
                value={renderDistance}
                onValueChange={handleRenderDistanceChange}
                minimumValue={3}
                maximumValue={10}
                step={1}
                style={styles.slider}
              />
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Simulation Distance:</Text>
              <Slider
                value={simulationDistance}
                onValueChange={handleSimulationDistanceChange}
                minimumValue={2}
                maximumValue={8}
                step={1}
                style={styles.slider}
              />
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Max Chunks:</Text>
              <Slider
                value={64}
                onValueChange={handleMaxChunksChange}
                minimumValue={16}
                maximumValue={128}
                step={16}
                style={styles.slider}
              />
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Profile:</Text>
              <View style={styles.profileSelector}>
                <TouchableOpacity 
                  style={styles.profileButton} 
                  onPress={() => setProfile('BALANCED')}>
                  <Text style={styles.profileText}>Balanced</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.profileButton} 
                  onPress={() => setProfile('PERFORMANCE')}>
                  <Text style={styles.profileText}>Performance</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.profileButton} 
                  onPress={() => setProfile('EXTREME')}>
                  <Text style={styles.profileText}>Extreme FPS</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.profileButton} 
                  onPress={() => setProfile('SMART')}>
                  <Text style={styles.profileText}>Smart Auto</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Lava Boost:</Text>
              <Switch
                value={true}
                onValueChange={handleToggleUltraMode}
                trackColor={{ false: '#767577', true: '#e94560' }}
                thumbColor={true ? '#e94560' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Launch Minecraft</Text>
          <View style={styles.launchButton}>
            <TouchableOpacity
              style={styles.launchButtonStyle}
              onPress={handleLaunchMinecraft}>
              <Text style={styles.launchButtonText}>LAUNCH MINECRAFT 1.21.4</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator 
              style={styles.loadingSpinner} 
              size="large" 
              color="#e94560" />
            <Text style={styles.loadingText}>Optimizing performance...</Text>
          </View>
        )}

        {!isRunning && (
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.section}
              onPress={handleStart}>
              <Text style={styles.startButtonText}>START ENGINE</Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
  },
  scrollContent: {
    padding: 15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 15,
    textAlign: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusLabel: {
    fontWeight: 'bold',
    color: '#e94560',
  },
  statusValue: {
    color: '#fff',
  },
  modeSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeLabel: {
    fontWeight: 'bold',
    color: '#e94560',
    marginRight: 10,
  },
  slider: {
    width: 200,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#16213e',
    borderRadius: 8,
  },
  settingLabel: {
    fontWeight: 'bold',
    color: '#e94560',
  },
  launchButtonStyle: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15,
  },
  launchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  startButtonText: {
    color: '#e94560',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    padding: 15,
    backgroundColor: '#0f3460',
    borderRadius: 10,
    marginVertical: 20,
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    zIndex: 10,
  },
  loadingSpinner: {
    marginBottom: 10,
  },
  loadingText: {
    color: '#aaa',
    textAlign: 'center',
  },
});

export default App;
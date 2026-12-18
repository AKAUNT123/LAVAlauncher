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
} from 'react-native';
import { DeviceDetector } from './src/engine/DeviceDetector';
import { LavaEngine } from './src/engine/LavaEngine';
import { CONFIG } from './src/engine/config';

const App = () => {
  const [fps, setFps] = useState(0);
  const [ramUsage, setRamUsage] = useState(0);
  const [temperature, setTemperature] = useState(0);
  const [renderDistance, setRenderDistance] = useState(10);
  const [chunksLoaded, setChunksLoaded] = useState(0);
  const [ultraMode, setUltraMode] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const deviceDetector = new DeviceDetector(CONFIG);
  const lavaEngine = new LavaEngine(CONFIG);

  useEffect(() => {
    const mod = NativeModules.LavaMinecraftModule;
    if (mod && mod.getLavaBoostSettings) {
      const profileName = (CONFIG.profiles && CONFIG.profiles.SMART_AUTO) ? 'SMART_AUTO' : null;
      mod.getLavaBoostSettings(CONFIG.ramMb || 2048, CONFIG.cpuCores || 4, profileName).then((s) => {
        if (s && s.renderDistance !== undefined) setRenderDistance(s.renderDistance);
      });
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      await deviceDetector.initialize();
      await lavaEngine.initialize();
      setIsRunning(true);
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

  const handleStart = () => {
    lavaEngine.start();
    setIsRunning(true);
  };

  const handleStop = () => {
    lavaEngine.stop();
    setIsRunning(false);
  };

  const handleToggleUltraMode = () => {
    const isUltra = lavaEngine.ultraMode.toggle();
    setUltraMode(isUltra);
  };

  const handleLaunchMinecraft = () => {
    const mod = NativeModules.LavaMinecraftModule;
    if (mod && mod.launchMinecraft) {
      mod.launchMinecraft('1.21.4').catch((e) => {
        Alert.alert('Launch Error', String(e));
      });
    }
  };

  const handleRenderDistanceChange = (value) => {
    lavaEngine.renderOptimizer.setRenderDistance(value);
    setRenderDistance(value);
  };

  const handleSimulationDistanceChange = (value) => {
    lavaEngine.renderOptimizer.setSimulationDistance(value);
  };

  const handleMaxChunksChange = (value) => {
    lavaEngine.chunkOptimizer.setMaxLoadedChunks(value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>LAVA Performance Engine</Text>
          <Text style={styles.subtitle}>Optimize Minecraft Java Edition for low-end Android devices</Text>
        </View>
        <View style={styles.panel}>
          <View style={styles.panelHeader}>
            <Text style={styles.panelTitle}>Engine Control</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={handleStart}>
                <Text style={styles.buttonText}>Start</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleStop}>
                <Text style={styles.buttonText}>Stop</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.launchButton]}
                onPress={handleLaunchMinecraft}>
                <Text style={styles.buttonText}>Launch Minecraft 1.21.4</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.panelBody}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>FPS:</Text>
              <Text style={styles.metricValue}>{fps}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>RAM:</Text>
              <Text style={styles.metricValue}>{ramUsage} MB</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Temperature:</Text>
              <Text style={styles.metricValue}>{temperature}°C</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Render Distance:</Text>
              <Text style={styles.metricValue}>{renderDistance}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Chunks Loaded:</Text>
              <Text style={styles.metricValue}>{chunksLoaded}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Ultra Mode:</Text>
              <Switch
                value={ultraMode}
                onValueChange={handleToggleUltraMode}
                trackColor={{ false: '#767577', true: '#e94560' }}
                thumbColor={ultraMode ? '#e94560' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>
        <View style={styles.panel}>
          <View style={styles.panelHeader}>
            <Text style={styles.panelTitle}>Settings</Text>
          </View>
          <View style={styles.panelBody}>
            <View style={styles.setting}>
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
            <View style={styles.setting}>
              <Text style={styles.settingLabel}>Simulation Distance:</Text>
              <Slider
                value={8}
                onValueChange={handleSimulationDistanceChange}
                minimumValue={2}
                maximumValue={8}
                step={1}
                style={styles.slider}
              />
            </View>
            <View style={styles.setting}>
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
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
  },
  panel: {
    marginBottom: 20,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e94560',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  button: {
    padding: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  primaryButton: {
    backgroundColor: '#e94560',
  },
  secondaryButton: {
    backgroundColor: '#0f3460',
  },
  launchButton: {
    backgroundColor: '#e94560',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  panelBody: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
  },
  metric: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#0f3460',
    borderRadius: 5,
  },
  metricLabel: {
    fontWeight: 'bold',
    color: '#e94560',
  },
  metricValue: {
    color: '#fff',
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#0f3460',
    borderRadius: 5,
  },
  settingLabel: {
    fontWeight: 'bold',
    color: '#e94560',
  },
  slider: {
    width: 200,
  },
});

export default App;
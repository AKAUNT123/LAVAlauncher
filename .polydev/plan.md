## LAVA Performance Engine — План разработки

### Этап 1: Архитектура и базовые модули
- `src/engine/LavaEngine.js` — главный движок, координирует все подсистемы
- `src/engine/config.js` — конфигурация по умолчанию для Helio G36 / Redmi A3
- `src/engine/DeviceDetector.js` — детекция устройства, CPU, RAM, GPU

### Этап 2: Extreme Render Optimization
- `src/engine/render/RenderOptimizer.js` — динамическое разрешение, оптимизация рендеринга
- `src/engine/render/ShaderOptimizer.js` — оптимизация шейдеров и эффектов

### Этап 3: Extreme Chunk Optimization
- `src/engine/chunk/ChunkOptimizer.js` — оптимизация загрузки и генерации чанков

### Этап 4: JVM Max Optimization
- `src/engine/jvm/JvmOptimizer.js` — интеллектуальная настройка JVM-флагов
- `src/engine/jvm/GcOptimizer.js` — оптимизация сборщика мусора

### Этап 5: CPU & Memory Optimization
- `src/engine/cpu/CpuOptimizer.js` — управление ядрами и троттлингом
- `src/engine/memory/MemoryOptimizer.js` — контроль RAM и heap

### Этап 6: Lava AI Boost (автоматическая оптимизация в реальном времени)
- `src/engine/ai/AiBoost.js` — мониторинг FPS/RAM/температуры и адаптация настроек

### Этап 7: Мод-оптимизация
- `src/engine/mods/ModManager.js` — управление Sodium, Lithium, FerriteCore и др.
- `src/engine/mods/ModCompatibility.js` — проверка совместимости с версиями MC

### Этап 8: Ultra Performance Mode
- `src/engine/ultra/UltraMode.js` — режим максимальной производительности

### Этап 9: FPS Benchmark
- `src/engine/benchmark/FpsBenchmark.js` — встроенный тест производительности

### Этап 10: UI и интеграция
- `index.html` — главный интерфейс лаунчера
- `src/ui/EnginePanel.js` — панель управления движком
- `src/ui/BenchmarkPanel.js` — панель бенчмарка
- `src/ui/SettingsPanel.js` — настройки оптимизации
- `src/ui/PerformanceMonitor.js` — мониторинг в реальном времени
- `style.css` — стили интерфейса

### Этап 11: Тестирование и финальная сборка
- Тестирование всех модулей
- Финальная оптимизация
- Создание AGENTS.md с заметками
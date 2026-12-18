# AGENTS.md

## Окружение
- Проект LavaLauncher: React Native 0.72 + Kotlin (Android).
- Сборка требует JDK 17 (Temurin), Gradle 8.x, Android SDK (platform 34, build-tools 34.0.0).
- В песочнице нет glibc dynamic loader для запуска JDK; sdkmanager требует Java.
- Сеть к dl.google.com и repo.maven.apache.org доступна, но медленная (~400 КБ/с).

## Структура
- `android/` — Android проект (Gradle).
- `android/app/src/main/java/com/lavalauncher/` — Lava Launcher Kotlin (модуль LavaMinecraftModule, LavaMinecraftPackage, пакет lava: LavaBoostEngine, LavaJVM, LavaMemory, LavaRender, LavaChunk, LavaCPU, LavaThermal, FrameSampler, LavaLauncher).
- `android/app/src/main/java/com/tungsten/` — исходники FCL 1.1.8.8 (FCLCore, FCL, FCLauncher, FCLLibrary, extracted из git tag 1.1.8.8).
- `src/` — JS (React Native) для UI Lava Boost. Все engine-модули экспортируют default (CpuOptimizer, GcOptimizer, RenderOptimizer, ChunkOptimizer, MemoryOptimizer, FpsBenchmark, UltraMode, AiBoost, ModManager, ModCompatibility, JvmOptimizer, DeviceDetector, LavaEngine).
- `index.js` — точка входа, регистрирует компонент LavaLauncher.
- `App.js` — главный экран; вызывает `NativeModules.LavaMinecraftModule.getLavaBoostSettings(ramMb, cores, profileName)` и `launchMinecraft(version)`.

## Профили Lava Boost (config.js + LavaBoostEngine.kt)
BALANCED, PERFORMANCE, EXTREME_FPS, SMART_AUTO.

## Ограничения
- Полный сбор APK не выполнен: отсутствуют JDK (нет loader) и Android SDK пакеты.
- XML-ресурсы проверены на валидность (python xml.dom.minidom).
- Поддержка ABI в `android/app/build.gradle`: `ndk { abiFilters "arm64-v8a", "armeabi-v7a" }`.
- FCL full compile требует внешних зависимостей (terracotta, lwjgl, zipfs provider, fakefx и др.) и полного FCL Gradle проекта; недоступно в текущей среде.

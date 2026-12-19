# AGENTS.md

## Окружение
- Проект LavaLauncher: React Native 0.72 + Kotlin (Android).
- Сборка требует JDK 17 (Temurin), Gradle 8.x, Android SDK (platform 34, build-tools 34.0.0).
- В песочнице установлен только openjdk8-jre-base (Java 8). Gradle 8.5 требует Java 17+ — локальная сборка невозможна.
- Android SDK: только cmdline-tools. Нет platforms, build-tools, NDK. sdkmanager требует Java 17+.
- Сеть к dl.google.com и repo.maven.apache.org доступна, но медленная (~400 КБ/с).
- Сборку APK выполнять через GitHub Actions (.github/workflows/build.yml).

## Структура
- `android/` — Android проект (Gradle).
- `android/app/src/main/java/com/lavalauncher/` — Lava Launcher Kotlin (LavaMinecraftModule, LavaMinecraftPackage, пакет lava: LavaBoostEngine, LavaJVM, LavaMemory, LavaRender, LavaChunk, LavaCPU, LavaThermal, FrameSampler, LavaLauncher, version: VersionAnalyzer, UniversalVersionOptimizationSystem, VersionProfile, VersionProfileManager).
- `android/app/src/main/java/com/tungsten/` — исходники FCL 1.1.8.8 (FCLCore, FCL, FCLauncher, FCLLibrary).
- `src/` — JS (React Native) для UI Lava Boost.
- `index.js` — точка входа, регистрирует компонент LavaLauncher.
- `App.js` — главный экран; вызывает `getLavaBoostSettings(ramMb, cores, profileName, versionId)` и `launchMinecraft(versionId)`.

## Профили Lava Boost (config.js + LavaBoostEngine.kt)
BALANCED, PERFORMANCE, EXTREME_FPS, SMART_AUTO. Каждый профиль применяется с учётом версии Minecraft через UniversalVersionOptimizationSystem.

## Версия оптимизации (версионная система)
- `VersionAnalyzer.java` — анализ версии Minecraft (CLASSIC, INDEV, INFDEV, ALPHA, BETA, RELEASE, UNKNOWN) с известными версиями (1.16.5, 1.20.4, 1.21.4 и др.).
- `UniversalVersionOptimizationSystem.java` — генерация индивидуальных профилей оптимизации для каждой версии/эпохи.
- `VersionProfile.java` — данные профиля (JVM flags, game args, render distance, simulation distance, chunk load limit, CPU threads).
- `VersionProfileManager.java` — управление профилями версий (кэширование, fallback).

## OfflineAuth
- Используется `OfflineAccount.playOffline(nickname).get()` для корректной офлайн-аутентификации FCL.

## Ограничения
- Локальная сборка APK невозможна: нет JDK 17+, нет Android SDK пакетов, нет NDK, нехватка памяти для скачивания больших файлов.
- XML-ресурсы проверены на валидность.
- Поддержка ABI: arm64-v8a, armeabi-v7a.
- FCL full compile требует внешних зависимостей — используется предсобранные native-libs из GitHub Actions.
- APK собирается через GitHub Actions (ARM64, ARM32, Universal).
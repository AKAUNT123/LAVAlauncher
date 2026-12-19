package com.lavalauncher.lava.version;

/**
 * Universal Version Optimization System.
 * Generates per-version optimization profiles based on VersionAnalyzer results.
 */
public final class UniversalVersionOptimizationSystem {

    public enum Profile {
        BALANCED, PERFORMANCE, EXTREME_FPS, SMART_AUTO
    }

    public static final class OptimizationProfile {
        public final String versionId;
        public final String javaVersion;
        public final int heapMb;
        public final int cpuThreads;
        public final int renderDistance;
        public final int simulationDistance;
        public final int chunkLoadLimit;
        public final String gcAlgorithm;
        public final String jvmFlags;
        public final boolean useSodium;
        public final boolean useLithium;
        public final boolean useFerriteCore;
        public final boolean useImmediatelyFast;
        public final boolean useEntityCulling;
        public final boolean useModernFix;
        public final String loader;

        public OptimizationProfile(String versionId, String javaVersion, int heapMb, int cpuThreads,
                int renderDistance, int simulationDistance, int chunkLoadLimit, String gcAlgorithm,
                String jvmFlags, boolean useSodium, boolean useLithium, boolean useFerriteCore,
                boolean useImmediatelyFast, boolean useEntityCulling, boolean useModernFix, String loader) {
            this.versionId = versionId;
            this.javaVersion = javaVersion;
            this.heapMb = heapMb;
            this.cpuThreads = cpuThreads;
            this.renderDistance = renderDistance;
            this.simulationDistance = simulationDistance;
            this.chunkLoadLimit = chunkLoadLimit;
            this.gcAlgorithm = gcAlgorithm;
            this.jvmFlags = jvmFlags;
            this.useSodium = useSodium;
            this.useLithium = useLithium;
            this.useFerriteCore = useFerriteCore;
            this.useImmediatelyFast = useImmediatelyFast;
            this.useEntityCulling = useEntityCulling;
            this.useModernFix = useModernFix;
            this.loader = loader;
        }
    }

    private final VersionAnalyzer analyzer = new VersionAnalyzer();

    public OptimizationProfile generate(String versionId, Profile profile, int ramMb, int cpuCores) {
        VersionAnalyzer.VersionInfo info = analyzer.analyze(versionId);
        int heapMb = Math.min(ramMb, Math.max(512, ramMb / 2));
        int cpuThreads = Math.max(1, Math.min(cpuCores, 8));
        int renderDistance = 6;
        int simulationDistance = 4;
        int chunkLoadLimit = 64;
        String gcAlgorithm = "G1";
        String jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=50";
        boolean useSodium = false, useLithium = false, useFerriteCore = false;
        boolean useImmediatelyFast = false, useEntityCulling = false, useModernFix = false;
        String loader = "vanilla";

        switch (info.era) {
            case CLASSIC:
            case INDEV:
            case INFDEV:
            case ALPHA:
            case BETA:
                heapMb = Math.max(512, heapMb / 2);
                cpuThreads = Math.max(1, cpuThreads / 2);
                renderDistance = 4;
                simulationDistance = 4;
                chunkLoadLimit = 32;
                gcAlgorithm = "ParallelGC";
                jvmFlags = "-XX:+UseParallelGC -XX:MaxGCPauseMillis=100";
                loader = "legacy";
                break;
            case RELEASE:
            default:
                if (info.requiresJava21 || info.requiresJava17) {
                    heapMb = Math.max(1024, heapMb);
                    cpuThreads = Math.max(2, cpuThreads);
                    renderDistance = 8;
                    simulationDistance = 6;
                    chunkLoadLimit = 96;
                    gcAlgorithm = "G1";
                    jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=50 -XX:G1NewSizePercent=20";
                    useSodium = true;
                    useLithium = true;
                    useFerriteCore = true;
                    useImmediatelyFast = true;
                    useEntityCulling = true;
                    useModernFix = true;
                    loader = "fabric";
                } else if (info.requiresJava11) {
                    heapMb = Math.max(1024, heapMb);
                    cpuThreads = Math.max(2, cpuThreads);
                    renderDistance = 6;
                    simulationDistance = 4;
                    chunkLoadLimit = 64;
                    gcAlgorithm = "G1";
                    jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=80";
                    useSodium = true;
                    useLithium = true;
                    useFerriteCore = true;
                    loader = "fabric";
                } else {
                    heapMb = Math.max(512, heapMb);
                    cpuThreads = Math.max(1, cpuThreads / 2);
                    renderDistance = 4;
                    simulationDistance = 4;
                    chunkLoadLimit = 32;
                    gcAlgorithm = "ParallelGC";
                    jvmFlags = "-XX:+UseParallelGC -XX:MaxGCPauseMillis=100";
                    loader = "legacy";
                }
                break;
        }

        // Apply version-specific overrides based on detailed version characteristics
        // These differentiate versions within the same era/Java version
        if (info.usesNewRenderer) {
            // 1.17+ uses the new renderer - requires Sodium for performance
            useSodium = true;
            if (info.requiresJava17 || info.requiresJava21) {
                // 1.17+ with Java 17+ can use full modern optimization stack
                useLithium = true;
                useFerriteCore = true;
                useImmediatelyFast = true;
                useEntityCulling = true;
                useModernFix = true;
                loader = "fabric";
            }
        }
        if (info.usesNewChunkSystem) {
            // 1.18+ uses the new chunk system - needs chunk-specific optimizations
            chunkLoadLimit = Math.max(chunkLoadLimit, 96);
            if (info.requiresJava17 || info.requiresJava21) {
                renderDistance = Math.max(renderDistance, 8);
                simulationDistance = Math.max(simulationDistance, 6);
                gcAlgorithm = "G1";
                jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=50 -XX:G1NewSizePercent=20";
            }
        }
        if (info.usesDataFixerUpper) {
            // 1.16+ uses DataFixerUpper - needs modern mod compatibility
            useSodium = true;
            useLithium = true;
            useFerriteCore = true;
            useImmediatelyFast = true;
            useEntityCulling = true;
            useModernFix = true;
            loader = "fabric";
        }
        if (info.usesModernResourcePack) {
            // 1.19+ uses modern resource packs - needs resource loading optimizations
            useImmediatelyFast = true;
            useEntityCulling = true;
            useModernFix = true;
        }

        // Apply profile overrides
        switch (profile) {
            case PERFORMANCE:
                cpuThreads = Math.max(2, cpuThreads);
                heapMb = Math.max(1024, heapMb);
                renderDistance = 8;
                simulationDistance = 6;
                chunkLoadLimit = 96;
                gcAlgorithm = "G1";
                jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=50 -XX:G1NewSizePercent=20";
                useSodium = true;
                useLithium = true;
                useFerriteCore = true;
                useImmediatelyFast = true;
                useEntityCulling = true;
                useModernFix = true;
                break;
            case EXTREME_FPS:
                cpuThreads = Math.max(2, cpuThreads);
                heapMb = Math.max(2048, heapMb);
                renderDistance = 12;
                simulationDistance = 8;
                chunkLoadLimit = 128;
                gcAlgorithm = "G1";
                jvmFlags = "-XX:+UseG1GC -XX:MaxGCPauseMillis=30 -XX:G1NewSizePercent=30";
                useSodium = true;
                useLithium = true;
                useFerriteCore = true;
                useImmediatelyFast = true;
                useEntityCulling = true;
                useModernFix = true;
                break;
            case SMART_AUTO:
            default:
                // Keep defaults, but ensure modern mods for modern versions
                if (info.requiresJava21 || info.requiresJava17) {
                    useSodium = true;
                    useLithium = true;
                    useFerriteCore = true;
                    useImmediatelyFast = true;
                    useEntityCulling = true;
                    useModernFix = true;
                    loader = "fabric";
                }
                break;
        }

        return new OptimizationProfile(
                versionId,
                info.requiresJava21 ? "21" : (info.requiresJava17 ? "17" : (info.requiresJava11 ? "11" : "8")),
                heapMb, cpuThreads, renderDistance, simulationDistance, chunkLoadLimit,
                gcAlgorithm, jvmFlags, useSodium, useLithium, useFerriteCore,
                useImmediatelyFast, useEntityCulling, useModernFix, loader);
    }
}
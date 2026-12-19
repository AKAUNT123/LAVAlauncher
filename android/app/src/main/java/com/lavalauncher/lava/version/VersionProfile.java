package com.lavalauncher.lava.version;

/**
 * Immutable per-version optimization profile.
 */
public final class VersionProfile {
    private final String versionId;
    private final String javaVersion;
    private final int heapMb;
    private final int cpuThreads;
    private final int renderDistance;
    private final int simulationDistance;
    private final int chunkLoadLimit;
    private final String gcAlgorithm;
    private final String jvmFlags;
    private final String loader;
    private final String createdAt;

    public VersionProfile(String versionId, String javaVersion, int heapMb, int cpuThreads,
            int renderDistance, int simulationDistance, int chunkLoadLimit, String gcAlgorithm,
            String jvmFlags, String loader, String createdAt) {
        this.versionId = versionId;
        this.javaVersion = javaVersion;
        this.heapMb = heapMb;
        this.cpuThreads = cpuThreads;
        this.renderDistance = renderDistance;
        this.simulationDistance = simulationDistance;
        this.chunkLoadLimit = chunkLoadLimit;
        this.gcAlgorithm = gcAlgorithm;
        this.jvmFlags = jvmFlags;
        this.loader = loader;
        this.createdAt = createdAt;
    }

    public String getVersionId() { return versionId; }
    public String getJavaVersion() { return javaVersion; }
    public int getHeapMb() { return heapMb; }
    public int getCpuThreads() { return cpuThreads; }
    public int getRenderDistance() { return renderDistance; }
    public int getSimulationDistance() { return simulationDistance; }
    public int getChunkLoadLimit() { return chunkLoadLimit; }
    public String getGcAlgorithm() { return gcAlgorithm; }
    public String getJvmFlags() { return jvmFlags; }
    public String getLoader() { return loader; }
    public String getCreatedAt() { return createdAt; }
}
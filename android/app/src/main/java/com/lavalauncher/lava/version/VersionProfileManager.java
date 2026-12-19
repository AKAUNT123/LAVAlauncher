package com.lavalauncher.lava.version;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Stores and manages per-version optimization profiles.
 */
public final class VersionProfileManager {
    private final Map<String, VersionProfile> profiles = new ConcurrentHashMap<>();

    public VersionProfile get(String versionId) {
        return profiles.get(versionId);
    }

    public VersionProfile put(String versionId, VersionProfile profile) {
        return profiles.put(versionId, profile);
    }

    public boolean remove(String versionId) {
        return profiles.remove(versionId) != null;
    }

    public boolean contains(String versionId) {
        return profiles.containsKey(versionId);
    }

    public Map<String, VersionProfile> getAll() {
        return new ConcurrentHashMap<>(profiles);
    }

    public void clear() {
        profiles.clear();
    }
}
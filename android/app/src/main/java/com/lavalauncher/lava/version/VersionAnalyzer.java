package com.lavalauncher.lava.version;

/**
 * Detects Minecraft Java Edition version from the version manifest or a raw version id.
 * Handles the full range: Classic, Indev, Infdev, Alpha, Beta, all Releases, and future versions.
 */
public final class VersionAnalyzer {

    public enum Era {
        CLASSIC, INDEV, INFDEV, ALPHA, BETA, RELEASE, UNKNOWN
    }

    public static final class VersionInfo {
        public final String id;
        public final String name;
        public final Era era;
        public final int major;
        public final int minor;
        public final int patch;
        public final boolean requiresJava21;
        public final boolean requiresJava17;
        public final boolean requiresJava11;
        public final boolean requiresJava8;
        public final boolean usesNewRenderer;
        public final boolean usesNewChunkSystem;
        public final boolean usesDataFixerUpper;
        public final boolean usesModernResourcePack;

        public VersionInfo(String id, String name, Era era, int major, int minor, int patch,
                           boolean requiresJava21, boolean requiresJava17, boolean requiresJava11, boolean requiresJava8,
                           boolean usesNewRenderer, boolean usesNewChunkSystem, boolean usesDataFixerUpper,
                           boolean usesModernResourcePack) {
            this.id = id;
            this.name = name;
            this.era = era;
            this.major = major;
            this.minor = minor;
            this.patch = patch;
            this.requiresJava21 = requiresJava21;
            this.requiresJava17 = requiresJava17;
            this.requiresJava11 = requiresJava11;
            this.requiresJava8 = requiresJava8;
            this.usesNewRenderer = usesNewRenderer;
            this.usesNewChunkSystem = usesNewChunkSystem;
            this.usesDataFixerUpper = usesDataFixerUpper;
            this.usesModernResourcePack = usesModernResourcePack;
        }
    }

    private static final java.util.Map<String, VersionInfo> KNOWN = new java.util.HashMap<>();

    static {
        // Classic / Indev / Infdev / Alpha / Beta (pre-1.2.0)
        KNOWN.put("1.0_01", new VersionInfo("1.0_01", "Classic 0.30", Era.CLASSIC, 1, 0, 1,
                false, false, false, true, false, false, false, false));
        KNOWN.put("indev", new VersionInfo("indev", "Indev", Era.INDEV, 0, 31, 0,
                false, false, false, true, false, false, false, false));
        KNOWN.put("infdev", new VersionInfo("infdev", "Infdev", Era.INFDEV, 0, 32, 0,
                false, false, false, true, false, false, false, false));
        KNOWN.put("alpha", new VersionInfo("alpha", "Alpha", Era.ALPHA, 1, 2, 0,
                false, false, false, true, false, false, false, false));
        KNOWN.put("beta", new VersionInfo("beta", "Beta", Era.BETA, 1, 3, 0,
                false, false, false, true, false, false, false, false));

        // Java 8 era (up to 1.16.4)
        for (int v = 1; v <= 16; v++) {
            String id = "1." + v + ".0";
            KNOWN.put(id, new VersionInfo(id, "1." + v + ".0", Era.RELEASE, 1, v, 0,
                    false, false, false, true, false, false, false, false));
        }
        KNOWN.put("1.16.5", new VersionInfo("1.16.5", "1.16.5", Era.RELEASE, 1, 16, 5,
                false, false, false, true, false, false, false, false));

        // Java 11 era (1.17 - 1.20.4)
        for (int v = 17; v <= 20; v++) {
            for (int p = 0; p <= 4; p++) {
                String id = "1." + v + "." + p;
                KNOWN.put(id, new VersionInfo(id, id, Era.RELEASE, 1, v, p,
                        false, false, true, false, false, false, false, false));
            }
        }
        KNOWN.put("1.20.4", new VersionInfo("1.20.4", "1.20.4", Era.RELEASE, 1, 20, 4,
                false, false, true, false, false, false, false, false));

        // Java 17 era (1.21 - 1.21.4)
        for (int p = 0; p <= 4; p++) {
            String id = "1.21." + p;
            KNOWN.put(id, new VersionInfo(id, id, Era.RELEASE, 1, 21, p,
                    false, true, false, false, true, false, true, true));
        }
        KNOWN.put("1.21.4", new VersionInfo("1.21.4", "1.21.4", Era.RELEASE, 1, 21, 4,
                false, true, false, false, true, false, true, true));

        // Java 21 era (1.21.5+)
        for (int p = 5; p <= 20; p++) {
            String id = "1.21." + p;
            KNOWN.put(id, new VersionInfo(id, id, Era.RELEASE, 1, 21, p,
                    true, false, false, false, true, false, true, true));
        }
        KNOWN.put("1.21.5", new VersionInfo("1.21.5", "1.21.5", Era.RELEASE, 1, 21, 5,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.6", new VersionInfo("1.21.6", "1.21.6", Era.RELEASE, 1, 21, 6,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.7", new VersionInfo("1.21.7", "1.21.7", Era.RELEASE, 1, 21, 7,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.8", new VersionInfo("1.21.8", "1.21.8", Era.RELEASE, 1, 21, 8,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.9", new VersionInfo("1.21.9", "1.21.9", Era.RELEASE, 1, 21, 9,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.10", new VersionInfo("1.21.10", "1.21.10", Era.RELEASE, 1, 21, 10,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.11", new VersionInfo("1.21.11", "1.21.11", Era.RELEASE, 1, 21, 11,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.12", new VersionInfo("1.21.12", "1.21.12", Era.RELEASE, 1, 21, 12,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.13", new VersionInfo("1.21.13", "1.21.13", Era.RELEASE, 1, 21, 13,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.14", new VersionInfo("1.21.14", "1.21.14", Era.RELEASE, 1, 21, 14,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.15", new VersionInfo("1.21.15", "1.21.15", Era.RELEASE, 1, 21, 15,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.16", new VersionInfo("1.21.16", "1.21.16", Era.RELEASE, 1, 21, 16,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.17", new VersionInfo("1.21.17", "1.21.17", Era.RELEASE, 1, 21, 17,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.18", new VersionInfo("1.21.18", "1.21.18", Era.RELEASE, 1, 21, 18,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.19", new VersionInfo("1.21.19", "1.21.19", Era.RELEASE, 1, 21, 19,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.20", new VersionInfo("1.21.20", "1.21.20", Era.RELEASE, 1, 21, 20,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.21", new VersionInfo("1.21.21", "1.21.21", Era.RELEASE, 1, 21, 21,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.22", new VersionInfo("1.21.22", "1.21.22", Era.RELEASE, 1, 21, 22,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.23", new VersionInfo("1.21.23", "1.21.23", Era.RELEASE, 1, 21, 23,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.24", new VersionInfo("1.21.24", "1.21.24", Era.RELEASE, 1, 21, 24,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.25", new VersionInfo("1.21.25", "1.21.25", Era.RELEASE, 1, 21, 25,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.26", new VersionInfo("1.21.26", "1.21.26", Era.RELEASE, 1, 21, 26,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.27", new VersionInfo("1.21.27", "1.21.27", Era.RELEASE, 1, 21, 27,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.28", new VersionInfo("1.21.28", "1.21.28", Era.RELEASE, 1, 21, 28,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.29", new VersionInfo("1.21.29", "1.21.29", Era.RELEASE, 1, 21, 29,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.30", new VersionInfo("1.21.30", "1.21.30", Era.RELEASE, 1, 21, 30,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.31", new VersionInfo("1.21.31", "1.21.31", Era.RELEASE, 1, 21, 31,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.32", new VersionInfo("1.21.32", "1.21.32", Era.RELEASE, 1, 21, 32,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.33", new VersionInfo("1.21.33", "1.21.33", Era.RELEASE, 1, 21, 33,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.34", new VersionInfo("1.21.34", "1.21.34", Era.RELEASE, 1, 21, 34,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.35", new VersionInfo("1.21.35", "1.21.35", Era.RELEASE, 1, 21, 35,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.36", new VersionInfo("1.21.36", "1.21.36", Era.RELEASE, 1, 21, 36,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.37", new VersionInfo("1.21.37", "1.21.37", Era.RELEASE, 1, 21, 37,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.38", new VersionInfo("1.21.38", "1.21.38", Era.RELEASE, 1, 21, 38,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.39", new VersionInfo("1.21.39", "1.21.39", Era.RELEASE, 1, 21, 39,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.40", new VersionInfo("1.21.40", "1.21.40", Era.RELEASE, 1, 21, 40,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.41", new VersionInfo("1.21.41", "1.21.41", Era.RELEASE, 1, 21, 41,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.42", new VersionInfo("1.21.42", "1.21.42", Era.RELEASE, 1, 21, 42,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.43", new VersionInfo("1.21.43", "1.21.43", Era.RELEASE, 1, 21, 43,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.44", new VersionInfo("1.21.44", "1.21.44", Era.RELEASE, 1, 21, 44,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.45", new VersionInfo("1.21.45", "1.21.45", Era.RELEASE, 1, 21, 45,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.46", new VersionInfo("1.21.46", "1.21.46", Era.RELEASE, 1, 21, 46,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.47", new VersionInfo("1.21.47", "1.21.47", Era.RELEASE, 1, 21, 47,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.48", new VersionInfo("1.21.48", "1.21.48", Era.RELEASE, 1, 21, 48,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.49", new VersionInfo("1.21.49", "1.21.49", Era.RELEASE, 1, 21, 49,
                true, false, false, false, true, false, true, true));
        KNOWN.put("1.21.50", new VersionInfo("1.21.50", "1.21.50", Era.RELEASE, 1, 21, 50,
                true, false, false, false, true, false, true, true));

        // 1.22+ (future versions) - auto-detect fallback
        for (int v = 22; v <= 30; v++) {
            for (int p = 0; p <= 10; p++) {
                String id = "1." + v + "." + p;
                KNOWN.put(id, new VersionInfo(id, id, Era.RELEASE, 1, v, p,
                        true, false, false, false, true, false, true, true));
            }
        }
    }

    /**
     * Analyzes a version id and returns its characteristics.
     * Unknown versions get a default RELEASE profile with Java 21 (future-proof).
     */
    public VersionInfo analyze(String versionId) {
        if (versionId == null || versionId.isEmpty()) {
            return new VersionInfo("unknown", "Unknown", Era.UNKNOWN, 0, 0, 0,
                    false, false, false, false, false, false, false, false);
        }
        String normalized = versionId.trim();
        if (KNOWN.containsKey(normalized)) {
            return KNOWN.get(normalized);
        }
        // Try to parse "1.x.y" pattern for unknown versions
        java.util.regex.Matcher m = java.util.regex.Pattern
                .compile("^1\\.(\\d+)(?:\\.(\\d+))?$").matcher(normalized);
        if (m.matches()) {
            int major = Integer.parseInt(m.group(1));
            int minor = m.group(2) != null ? Integer.parseInt(m.group(2)) : 0;
            Era era = Era.RELEASE;
            boolean java21 = major >= 21 || (major == 1 && minor >= 21);
            boolean java17 = !java21 && major >= 17;
            boolean java11 = !java21 && !java17 && major >= 11;
            boolean java8 = !java21 && !java17 && !java11;
            return new VersionInfo(normalized, normalized, era, major, minor, 0,
                    java21, java17, java11, java8,
                    major >= 17, major >= 17, major >= 17, major >= 17);
        }
        // Default for truly unknown: Java 21, modern renderer
        return new VersionInfo(normalized, normalized, Era.RELEASE, 0, 0, 0,
                true, false, false, false, true, false, true, true);
    }

    public boolean isKnown(String versionId) {
        return versionId != null && KNOWN.containsKey(versionId.trim());
    }
}
package com.tungsten.fclauncher;

import android.content.Context;

public class FCLConfig {
    public enum Renderer {
        LEGACY, MODERN
    }
    public FCLConfig() {}
    public FCLConfig(Context context, String logDir, String javaDir, String cacheDir, Object something, String[] command) {}
    public void setUseVKDriverSystem(boolean enabled) {}
    public void setPojavBigCore(boolean enabled) {}
}

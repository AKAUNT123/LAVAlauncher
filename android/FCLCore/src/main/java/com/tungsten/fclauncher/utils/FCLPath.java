package com.tungsten.fclauncher.utils;

import android.content.Context;
import java.io.File;

public class FCLPath {
    public static Context CONTEXT;
    public static final File CACHE_DIR = new File("");
    public static final File NATIVE_LIB_DIR = new File("");
    public static final String JAVA_8_PATH = "";
    public static final String JAVA_11_PATH = "";
    public static final String JAVA_17_PATH = "";
    public static final String JAVA_21_PATH = "";
    public static final String LWJGL_DIR = "";
    public static File getExternalStorageDir() {
        return new File("");
    }
}

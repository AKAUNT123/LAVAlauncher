package com.tungsten.fclauncher.utils;

public enum Architecture {
    ARM64, ARM32, UNKNOWN;

    public static boolean is32BitsDevice() {
        return true;
    }
}

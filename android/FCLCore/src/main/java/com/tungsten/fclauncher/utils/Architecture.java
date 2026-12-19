package com.tungsten.fclauncher.utils;

public enum Architecture {
    ARM64, ARM32, UNKNOWN;

    public boolean is32BitsDevice() {
        return this == ARM32;
    }
}

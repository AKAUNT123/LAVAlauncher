package com.tungsten.fclauncher;

import com.tungsten.fclauncher.bridge.FCLBridge;

public class FCLauncher {
    public static void launch(String versionId) {}
    public static FCLBridge launchAPIInstaller(FCLConfig config) { return new FCLBridge(); }
    public static FCLBridge launchMinecraft(FCLConfig config) { return new FCLBridge(); }
}

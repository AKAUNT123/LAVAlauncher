package com.tungsten.fclauncher.bridge;

public interface FCLBridgeCallback {
    void onSuccess(Object result);
    void onFailure(Exception e);
    void onCursorModeChange(int mode);
    void onHitResultTypeChange(int type);
    void onLog(String message);
}

package com.tungsten.fclauncher.bridge;

public interface FCLBridgeCallback {
    void onSuccess(Object result);
    void onFailure(Exception e);
}

package com.tungsten.fclcore.fakefx.beans;

import org.jetbrains.annotations.Nullable;

public interface Observable {
    void addListener(@Nullable InvalidationListener listener);
    void removeListener(@Nullable InvalidationListener listener);
}
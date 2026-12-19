package com.tungsten.fclcore.fakefx.beans;

public interface Observable {
    void addListener(InvalidationListener listener);
    void removeListener(InvalidationListener listener);
}
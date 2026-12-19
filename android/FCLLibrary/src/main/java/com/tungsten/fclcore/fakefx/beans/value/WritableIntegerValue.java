package com.tungsten.fclcore.fakefx.beans.value;

public interface WritableIntegerValue {
    void set(int value);
    int get();
    boolean isBound();
    void bind(ObservableValue<? extends Number> observable);
    void unbind();
}
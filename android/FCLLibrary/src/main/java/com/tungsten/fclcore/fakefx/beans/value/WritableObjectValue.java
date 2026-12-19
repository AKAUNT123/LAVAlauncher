package com.tungsten.fclcore.fakefx.beans.value;

public interface WritableObjectValue<T> {
    void set(T value);
    T get();
    boolean isBound();
    void bind(ObservableValue<? extends T> observable);
    void unbind();
}
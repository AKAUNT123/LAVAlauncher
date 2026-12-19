package com.tungsten.fclcore.fakefx.beans.value;

public interface WritableBooleanValue {
    void set(boolean value);
    boolean get();
    boolean isBound();
    void bind(ObservableValue<? extends Boolean> observable);
    void unbind();
}
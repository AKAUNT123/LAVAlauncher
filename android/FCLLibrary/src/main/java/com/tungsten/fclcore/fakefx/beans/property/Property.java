package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;

public interface Property<T> extends ReadOnlyProperty<T>, ObservableValue<T> {
    void setValue(T value);
    void bind(ObservableValue<? extends T> observable);
    void unbind();
    boolean isBound();
    void bindBidirectional(Property<T> other);
    void unbindBidirectional(Property<T> other);
}
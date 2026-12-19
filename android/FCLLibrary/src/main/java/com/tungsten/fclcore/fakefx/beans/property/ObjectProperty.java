package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.value.WritableObjectValue;

public abstract class ObjectProperty<T> extends ReadOnlyObjectProperty<T> implements Property<T>, WritableObjectValue<T> {
    public ObjectProperty() {}
    @Override public void setValue(T v) { set(v); }
}
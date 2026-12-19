package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.Observable;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;
import com.tungsten.fclcore.fakefx.beans.property.Property;

public abstract class ObjectPropertyBase<T> extends ObjectProperty<T> {
    private T value;

    public ObjectPropertyBase() {}
    public ObjectPropertyBase(T initialValue) { this.value = initialValue; }

    @Override public void addListener(InvalidationListener listener) {}
    @Override public void removeListener(InvalidationListener listener) {}
    @Override public void addListener(ChangeListener<? super T> listener) {}
    @Override public void removeListener(ChangeListener<? super T> listener) {}
    @Override public T get() { return value; }
    @Override public void set(T newValue) { value = newValue; }
    @Override public T getValue() { return value; }
    @Override public void setValue(T v) { set(v); }
    @Override public boolean isBound() { return false; }
    @Override public void bind(ObservableValue<? extends T> observable) {}
    @Override public void unbind() {}
    @Override public void bindBidirectional(Property<T> other) {}
    @Override public void unbindBidirectional(Property<T> other) {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
    public void invalidated() {}
}
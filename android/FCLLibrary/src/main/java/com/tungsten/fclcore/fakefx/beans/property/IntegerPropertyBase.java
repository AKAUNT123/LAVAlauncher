package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.Observable;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;

public abstract class IntegerPropertyBase extends IntegerProperty {
    private int value = 0;

    public IntegerPropertyBase() {}
    public IntegerPropertyBase(int initialValue) { this.value = initialValue; }

    @Override public void addListener(InvalidationListener listener) {}
    @Override public void removeListener(InvalidationListener listener) {}
    @Override public void addListener(ChangeListener<? super Number> listener) {}
    @Override public void removeListener(ChangeListener<? super Number> listener) {}
    @Override public int get() { return value; }
    @Override public void set(int newValue) { value = newValue; }
    @Override public boolean isBound() { return false; }
    @Override public void bind(ObservableValue<? extends Number> observable) {}
    @Override public void unbind() {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
    public void invalidated() {}
}
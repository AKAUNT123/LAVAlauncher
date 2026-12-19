package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.Observable;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;
import com.tungsten.fclcore.fakefx.beans.property.Property;

public abstract class BooleanPropertyBase extends BooleanProperty {
    private boolean value = false;

    public BooleanPropertyBase() {}
    public BooleanPropertyBase(boolean initialValue) { this.value = initialValue; }

    @Override public void addListener(InvalidationListener listener) {}
    @Override public void removeListener(InvalidationListener listener) {}
    @Override public void addListener(ChangeListener<? super Boolean> listener) {}
    @Override public void removeListener(ChangeListener<? super Boolean> listener) {}
    @Override public boolean get() { return value; }
    @Override public void set(boolean newValue) { value = newValue; }
    @Override public Boolean getValue() { return value; }
    @Override public void setValue(Boolean v) { if (v == null) set(false); else set(v); }
    @Override public boolean booleanValue() { return value; }
    @Override public boolean isBound() { return false; }
    @Override public void bind(ObservableValue<? extends Boolean> observable) {}
    @Override public void unbind() {}
    @Override public void bindBidirectional(Property<Boolean> other) {}
    @Override public void unbindBidirectional(Property<Boolean> other) {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
    public void invalidated() {}
}
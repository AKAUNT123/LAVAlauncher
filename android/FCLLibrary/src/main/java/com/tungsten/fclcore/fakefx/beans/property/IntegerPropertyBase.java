package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.Observable;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;
import com.tungsten.fclcore.fakefx.beans.property.Property;
import org.jetbrains.annotations.Nullable;

public abstract class IntegerPropertyBase extends IntegerProperty implements Number {
    private int value = 0;

    public IntegerPropertyBase() {}
    public IntegerPropertyBase(int initialValue) { this.value = initialValue; }

    @Override public void addListener(@Nullable InvalidationListener listener) {}
    @Override public void removeListener(@Nullable InvalidationListener listener) {}
    @Override public void addListener(@Nullable ChangeListener<? super Number> listener) {}
    @Override public void removeListener(@Nullable ChangeListener<? super Number> listener) {}
    @Override public int get() { return value; }
    @Override public void set(int newValue) { value = newValue; }
    @Override public Number getValue() { return value; }
    @Override public void setValue(Number v) { if (v == null) set(0); else set(v.intValue()); }
    @Override public int intValue() { return value; }
    @Override public long longValue() { return value; }
    @Override public float floatValue() { return value; }
    @Override public double doubleValue() { return value; }
    @Override public byte byteValue() { return (byte) value; }
    @Override public short shortValue() { return (short) value; }
    @Override public boolean isBound() { return false; }
    @Override public void bind(ObservableValue<? extends Number> observable) {}
    @Override public void unbind() {}
    @Override public void bindBidirectional(Property<Number> other) {}
    @Override public void unbindBidirectional(Property<Number> other) {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
    public void invalidated() {}
}
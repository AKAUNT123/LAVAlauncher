package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.value.WritableIntegerValue;

public abstract class IntegerProperty extends ReadOnlyIntegerProperty implements Property<Number>, WritableIntegerValue {
    public IntegerProperty() {}
    @Override public void setValue(Number v) { if (v == null) set(0); else set(v.intValue()); }
}
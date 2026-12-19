package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.value.WritableBooleanValue;

public abstract class BooleanProperty extends ReadOnlyBooleanProperty implements Property<Boolean>, WritableBooleanValue {
    public BooleanProperty() {}
    @Override public void setValue(Boolean v) { if (v == null) set(false); else set(v); }
}
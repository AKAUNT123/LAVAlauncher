package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.binding.BooleanExpression;

public abstract class ReadOnlyBooleanProperty extends BooleanExpression implements ReadOnlyProperty<Boolean> {
    public ReadOnlyBooleanProperty() {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
}
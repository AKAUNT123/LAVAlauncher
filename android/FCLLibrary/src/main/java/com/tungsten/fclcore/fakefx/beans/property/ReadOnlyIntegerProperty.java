package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.binding.IntegerExpression;

public abstract class ReadOnlyIntegerProperty extends IntegerExpression implements ReadOnlyProperty<Number> {
    public ReadOnlyIntegerProperty() {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
}
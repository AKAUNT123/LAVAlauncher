package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.binding.ObjectExpression;

public abstract class ReadOnlyObjectProperty<T> extends ObjectExpression<T> implements ReadOnlyProperty<T> {
    public ReadOnlyObjectProperty() {}
    @Override public Object getBean() { return null; }
    @Override public String getName() { return ""; }
}
package com.tungsten.fclcore.fakefx.beans.binding;

import com.tungsten.fclcore.fakefx.beans.value.ObservableIntegerValue;

public abstract class IntegerExpression implements ObservableIntegerValue {
    @Override public void addListener(InvalidationListener listener) {}
    @Override public void removeListener(InvalidationListener listener) {}
    @Override public void addListener(ChangeListener<? super Number> listener) {}
    @Override public void removeListener(ChangeListener<? super Number> listener) {}
}
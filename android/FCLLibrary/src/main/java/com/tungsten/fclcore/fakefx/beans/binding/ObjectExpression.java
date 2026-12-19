package com.tungsten.fclcore.fakefx.beans.binding;

import com.tungsten.fclcore.fakefx.beans.value.ObservableObjectValue;

public abstract class ObjectExpression<T> implements ObservableObjectValue<T> {
    @Override public void addListener(InvalidationListener listener) {}
    @Override public void removeListener(InvalidationListener listener) {}
    @Override public void addListener(ChangeListener<? super T> listener) {}
    @Override public void removeListener(ChangeListener<? super T> listener) {}
}
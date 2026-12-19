package com.tungsten.fclcore.fakefx.beans.binding;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableIntegerValue;
import org.jetbrains.annotations.Nullable;

public abstract class IntegerExpression implements ObservableIntegerValue {
    @Override public void addListener(@Nullable InvalidationListener listener) {}
    @Override public void removeListener(@Nullable InvalidationListener listener) {}
    @Override public void addListener(@Nullable ChangeListener<? super Number> listener) {}
    @Override public void removeListener(@Nullable ChangeListener<? super Number> listener) {}
}
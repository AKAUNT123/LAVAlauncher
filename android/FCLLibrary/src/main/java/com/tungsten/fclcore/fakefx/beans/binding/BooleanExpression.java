package com.tungsten.fclcore.fakefx.beans.binding;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import com.tungsten.fclcore.fakefx.beans.value.ChangeListener;
import com.tungsten.fclcore.fakefx.beans.value.ObservableBooleanValue;
import org.jetbrains.annotations.Nullable;

public abstract class BooleanExpression implements ObservableBooleanValue {
    @Override public void addListener(@Nullable InvalidationListener listener) {}
    @Override public void removeListener(@Nullable InvalidationListener listener) {}
    @Override public void addListener(@Nullable ChangeListener<? super Boolean> listener) {}
    @Override public void removeListener(@Nullable ChangeListener<? super Boolean> listener) {}
}
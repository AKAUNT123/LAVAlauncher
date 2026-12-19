package com.tungsten.fclcore.fakefx.beans.value;

import com.tungsten.fclcore.fakefx.beans.InvalidationListener;
import org.jetbrains.annotations.Nullable;

public interface ObservableValue<T> {
    T getValue();
    void addListener(@Nullable InvalidationListener listener);
    void removeListener(@Nullable InvalidationListener listener);
    void addListener(@Nullable ChangeListener<? super T> listener);
    void removeListener(@Nullable ChangeListener<? super T> listener);
}
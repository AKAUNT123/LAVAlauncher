package com.tungsten.fclcore.fakefx.beans.value;

import com.tungsten.fclcore.fakefx.beans.Observable;

public interface ObservableObjectValue<T> extends ObservableValue<T> {
    T get();
}
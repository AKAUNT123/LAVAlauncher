package com.tungsten.fclcore.fakefx.beans.property;

import com.tungsten.fclcore.fakefx.beans.value.ObservableValue;

public interface ReadOnlyProperty<T> extends ObservableValue<T> {
    Object getBean();
    String getName();
}
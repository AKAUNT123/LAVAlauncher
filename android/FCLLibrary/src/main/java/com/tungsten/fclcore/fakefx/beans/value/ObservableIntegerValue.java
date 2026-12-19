package com.tungsten.fclcore.fakefx.beans.value;

import com.tungsten.fclcore.fakefx.beans.Observable;

public interface ObservableIntegerValue extends ObservableValue<Number> {
    int get();
    int intValue();
}
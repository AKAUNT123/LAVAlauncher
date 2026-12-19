package com.tungsten.fclcore.fakefx.beans.value;

import com.tungsten.fclcore.fakefx.beans.Observable;

public interface ObservableBooleanValue extends ObservableValue<Boolean> {
    boolean get();
    boolean booleanValue();
}
package com.tungsten.fclcore.fakefx.beans.value;

public interface ObservableValue<T> {
    T getValue();
    void addListener(InvalidationListener listener);
    void removeListener(InvalidationListener listener);
    void addListener(ChangeListener<? super T> listener);
    void removeListener(ChangeListener<? super T> listener);
}
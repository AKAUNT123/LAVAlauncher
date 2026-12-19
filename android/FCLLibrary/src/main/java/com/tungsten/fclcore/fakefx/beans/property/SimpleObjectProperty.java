package com.tungsten.fclcore.fakefx.beans.property;

public class SimpleObjectProperty<T> extends ObjectPropertyBase<T> {
    public SimpleObjectProperty() {}
    public SimpleObjectProperty(T initialValue) { super(initialValue); }
    public SimpleObjectProperty(Object bean, String name, T initialValue) { super(initialValue); }
}
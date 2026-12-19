package com.tungsten.fclcore.fakefx.beans.property;

public class SimpleIntegerProperty extends IntegerPropertyBase {
    public SimpleIntegerProperty() {}
    public SimpleIntegerProperty(int initialValue) { super(initialValue); }
    public SimpleIntegerProperty(Object bean, String name, int initialValue) { super(initialValue); }
}
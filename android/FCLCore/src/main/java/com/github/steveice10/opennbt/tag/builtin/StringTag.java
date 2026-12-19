package com.github.steveice10.opennbt.tag.builtin;

public class StringTag extends Tag {
    private final String value;
    public StringTag(String value) { this.value = value; }
    public StringTag(String key, String value) { this.value = value; }
    public String getValue() { return value; }
    @Override public byte getType() { return 8; }
}

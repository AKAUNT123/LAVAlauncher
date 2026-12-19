package com.github.steveice10.opennbt.tag.builtin;

public class LongTag extends Tag {
    private final long value;
    public LongTag(long value) { this.value = value; }
    public long getValue() { return value; }
    @Override public byte getType() { return 4; }
}

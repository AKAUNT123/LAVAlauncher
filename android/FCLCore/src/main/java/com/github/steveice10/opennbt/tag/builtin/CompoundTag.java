package com.github.steveice10.opennbt.tag.builtin;

import java.util.LinkedHashMap;
import java.util.Map;

public class CompoundTag extends Tag {
    private final Map<String, Tag> tags = new LinkedHashMap<>();
    public CompoundTag() {}
    public CompoundTag(Map<String, Tag> tags) { this.tags.putAll(tags); }
    public CompoundTag get(String key) {
        Tag tag = tags.get(key);
        return tag instanceof CompoundTag ? (CompoundTag) tag : null;
    }
    public Tag getTag(String key) { return tags.get(key); }
    public void put(String key, Tag tag) { tags.put(key, tag); }
    public <T extends Tag> T get(String key, Class<T> type) {
        Tag tag = tags.get(key);
        return type.isInstance(tag) ? type.cast(tag) : null;
    }
    @Override public byte getType() { return 10; }
}

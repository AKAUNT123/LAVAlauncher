package com.github.steveice10.opennbt.tag.builtin;

import java.util.LinkedHashMap;
import java.util.Map;

public class CompoundTag extends Tag {
    private final Map<String, Tag> tags = new LinkedHashMap<>();
    public CompoundTag() {}
    public CompoundTag(Map<String, Tag> tags) { this.tags.putAll(tags); }
    public Tag get(String key) { return tags.get(key); }
    public <T extends Tag> T get(String key, Class<T> type) {
        Tag tag = tags.get(key);
        return type.isInstance(tag) ? type.cast(tag) : null;
    }
    public void put(String key, Tag tag) { tags.put(key, tag); }
    @Override public byte getType() { return 10; }
}

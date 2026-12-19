package com.github.marschall.com.sun.nio.zipfs;

import java.nio.file.FileSystem;
import java.nio.file.Path;
import java.util.Map;

public class ZipFileSystemProvider {
    public static final ZipFileSystemProvider INSTANCE = new ZipFileSystemProvider();
    public String getScheme() { return "zip"; }
    public Path getPath(Path path, String... args) { return path; }
    public FileSystem newFileSystem(Path path, Map<String, ?> env) {
        throw new UnsupportedOperationException("ZipFileSystemProvider stub");
    }
}

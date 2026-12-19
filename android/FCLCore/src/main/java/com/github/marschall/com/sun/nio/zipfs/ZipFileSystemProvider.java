package com.github.marschall.com.sun.nio.zipfs;

import java.nio.file.Path;

public class ZipFileSystemProvider {
    public static final ZipFileSystemProvider INSTANCE = new ZipFileSystemProvider();
    public String getScheme() { return "zip"; }
    public Path getPath(Path path, String... args) { return path; }
}

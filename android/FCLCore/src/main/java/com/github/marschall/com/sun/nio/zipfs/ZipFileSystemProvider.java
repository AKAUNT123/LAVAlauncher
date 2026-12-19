package com.github.marschall.com.sun.nio.zipfs;

import java.nio.file.FileSystemProvider;

public class ZipFileSystemProvider extends FileSystemProvider {
    @Override public String getScheme() { return "zip"; }
    @Override public java.nio.file.Path getPath(java.nio.file.Path path, String... args) { return path; }
    @Override public java.nio.file.spi.FileSystem newFileSystem(java.nio.file.Path path, java.util.Map<String, ?> env) throws java.io.IOException { throw new java.io.UnsupportedOperationException(); }
    @Override public java.nio.file.spi.FileSystem getFileSystem(java.net.URI uri) { throw new java.io.UnsupportedOperationException(); }
    @Override public java.nio.file.Path getPath(java.net.URI uri) { throw new java.io.UnsupportedOperationException(); }
}

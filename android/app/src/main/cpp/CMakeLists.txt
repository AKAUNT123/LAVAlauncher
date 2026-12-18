cmake_minimum_required(VERSION 3.22.1)
project(lava_bridge LANGUAGES CXX)

# Android NDK toolchain setup
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Output directory for shared libraries
set(CMAKE_LIBRARY_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR})

# Find Android log library
find_library(log-lib log)

# Find FCL native libraries (prebuilt from CI build-native job)
# CMAKE_SOURCE_DIR = .../app/src/main/cpp, so ../../jniLibs = .../app/src/main/jniLibs
set(FCL_NATIVE_DIR ${CMAKE_SOURCE_DIR}/../../jniLibs/${ANDROID_ABI})

# libfcl.so - FCL loader
if(EXISTS ${FCL_NATIVE_DIR}/libfcl.so)
    add_library(fcl SHARED IMPORTED)
    set_target_properties(fcl PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libfcl.so
    )
    message(STATUS "Found libfcl.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libfcl.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libpojavexec.so - Pojav main execution library
if(EXISTS ${FCL_NATIVE_DIR}/libpojavexec.so)
    add_library(pojavexec SHARED IMPORTED)
    set_target_properties(pojavexec PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libpojavexec.so
    )
    message(STATUS "Found libpojavexec.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libpojavexec.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libpojavexec_awt.so - Pojav AWT bridge
if(EXISTS ${FCL_NATIVE_DIR}/libpojavexec_awt.so)
    add_library(pojavexec_awt SHARED IMPORTED)
    set_target_properties(pojavexec_awt PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libpojavexec_awt.so
    )
    message(STATUS "Found libpojavexec_awt.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libpojavexec_awt.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libbytehook.so - ByteHook library
if(EXISTS ${FCL_NATIVE_DIR}/libbytehook.so)
    add_library(bytehook SHARED IMPORTED)
    set_target_properties(bytehook PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libbytehook.so
    )
    message(STATUS "Found libbytehook.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libbytehook.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libandroidnsbypass.so - Android linker namespace bypass
if(EXISTS ${FCL_NATIVE_DIR}/libandroidnsbypass.so)
    add_library(androidnsbypass SHARED IMPORTED)
    set_target_properties(androidnsbypass PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libandroidnsbypass.so
    )
    message(STATUS "Found libandroidnsbypass.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libandroidnsbypass.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# liblinkerhook.so - Linker hook for custom Vulkan drivers
if(EXISTS ${FCL_NATIVE_DIR}/liblinkerhook.so)
    add_library(linkerhook SHARED IMPORTED)
    set_target_properties(linkerhook PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/liblinkerhook.so
    )
    message(STATUS "Found liblinkerhook.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: liblinkerhook.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libawt_headless.so - Headless AWT placeholder
if(EXISTS ${FCL_NATIVE_DIR}/libawt_headless.so)
    add_library(awt_headless SHARED IMPORTED)
    set_target_properties(awt_headless PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libawt_headless.so
    )
    message(STATUS "Found libawt_headless.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libawt_headless.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libawt_xawt.so - XAWT bridge
if(EXISTS ${FCL_NATIVE_DIR}/libawt_xawt.so)
    add_library(awt_xawt SHARED IMPORTED)
    set_target_properties(awt_xawt PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libawt_xawt.so
    )
    message(STATUS "Found libawt_xawt.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libawt_xawt.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libvulkan_check.so - Vulkan capability check
if(EXISTS ${FCL_NATIVE_DIR}/libvulkan_check.so)
    add_library(vulkan_check SHARED IMPORTED)
    set_target_properties(vulkan_check PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libvulkan_check.so
    )
    message(STATUS "Found libvulkan_check.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libvulkan_check.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libvkshim.so - Vulkan shim
if(EXISTS ${FCL_NATIVE_DIR}/libvkshim.so)
    add_library(vkshim SHARED IMPORTED)
    set_target_properties(vkshim PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libvkshim.so
    )
    message(STATUS "Found libvkshim.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libvkshim.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libglxshim.so - GLX shim for LWJGL
if(EXISTS ${FCL_NATIVE_DIR}/libglxshim.so)
    add_library(glxshim SHARED IMPORTED)
    set_target_properties(glxshim PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libglxshim.so
    )
    message(STATUS "Found libglxshim.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libglxshim.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# libjsound.so - Java sound implementation
if(EXISTS ${FCL_NATIVE_DIR}/libjsound.so)
    add_library(jsound SHARED IMPORTED)
    set_target_properties(jsound PROPERTIES
        IMPORTED_LOCATION ${FCL_NATIVE_DIR}/libjsound.so
    )
    message(STATUS "Found libjsound.so at ${FCL_NATIVE_DIR}")
else()
    message(FATAL_ERROR "REQUIRED: libjsound.so not found at ${FCL_NATIVE_DIR}. Build-native job must produce this library.")
endif()

# Create our native bridge library
add_library(lava_bridge SHARED
    lava_bridge.cpp
)

# Include directories
target_include_directories(lava_bridge PRIVATE
    ${CMAKE_SOURCE_DIR}
    ${ANDROID_NDK}/sysroot/usr/include
)

# Link libraries - link all FCL native libraries
target_link_libraries(lava_bridge
    ${log-lib}
    fcl
    pojavexec
    pojavexec_awt
    bytehook
    androidnsbypass
    linkerhook
    awt_headless
    awt_xawt
    vulkan_check
    vkshim
    glxshim
    jsound
    android
    dl
    m
)

# Set properties
set_target_properties(lava_bridge PROPERTIES
    ANDROID_SO_UNDEFINED_ERROR off
    CXX_VISIBILITY_PRESET hidden
    VISIBILITY_INLINES_HIDDEN ON
)

# Installation
install(TARGETS lava_bridge
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
)
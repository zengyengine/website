# Fog of War

> **Availability:** SDK / GPU extension

Inspect the WGSL overlay package in `examples/plugins/fog-of-war`. Run `zig build test-fog-of-war-gpu -Dzengy-profile=desktop` with a supported adapter. The hook records into the actual PBR command stream. The test checks pixel effects; a full fog exploration system also needs gameplay visibility data and persistence.

## See also

- [Readme](../README.md)

## Source reference

- [examples/plugins/fog-of-war/plugin.zig](https://github.com/zengyengine/zengy/blob/main/examples/plugins/fog-of-war/plugin.zig)
- [examples/plugins/fog-of-war/gpu_test.zig](https://github.com/zengyengine/zengy/blob/main/examples/plugins/fog-of-war/gpu_test.zig)

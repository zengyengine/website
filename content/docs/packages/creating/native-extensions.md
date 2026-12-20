# Native extensions

Integrate C, C++ or Rust through the versioned host.

Export `ae_plugin_entry` returning an `AEPluginApi` compatible with `include/engine_extension.h`. Implement load/start/stop/unload, verify `struct_size` and ABI versions, and use the host service lookup. Do not pass Zig-specific layouts through C unless explicitly specified. The host ABI is 1.1 (`AE_ABI_MAJOR` 1, `AE_ABI_MINOR` 1; minor additions are append-only); the physics backend slot is version 6 (`engine.physics.backend/6`) and the C physics consumer API is version 2 (`engine.physics.c_api/2`). Native code runs with host privileges. The dynamic ABI is narrower than the static Zig SDK; not all ECS or render functions are exposed.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [include/engine_extension.h](https://github.com/zengyengine/zengy/blob/release/0.4/include/engine_extension.h)
- [src/core/abi.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/abi.zig)
- [src/physics/backend/cabi.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/backend/cabi.zig)
- [examples/plugins/native-c/plugin.c](https://github.com/zengyengine/zengy/blob/release/0.4/examples/plugins/native-c/plugin.c)

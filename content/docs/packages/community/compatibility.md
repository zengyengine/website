# Package compatibility

Verify engine/SDK version, Zig toolchain, target OS and architecture, and native ABI compatibility. The engine host ABI is 1.0; the separate physics backend ABI is 4. Static plugins share type identity with the host SDK and must compile against a matching version. A descriptive plugin manifest does not enforce all compatibility automatically. Pin a source revision, check dependency hashes where applicable and test installation in a clean consumer. Never assume all packages support headless mode, GPU features, or script providers.

## See also

- [Using Packages](../using-packages.md)

## Source reference

- [src/core/abi.zig](https://github.com/zengyengine/zengy/blob/main/src/core/abi.zig)
- [src/physics/backend/cabi.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/backend/cabi.zig)
- [tools/cli/plugin_manifest.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_manifest.zig)

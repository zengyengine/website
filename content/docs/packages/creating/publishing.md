# Publishing packages

Publish an independently versioned source repository with a clear license, version tag, Zig manifest, README, tests, and examples. Document supported SDK versions, Zig toolchain, targets, public entrypoint, whether integration is static or native, native requirements, and known limitations. Pin source dependencies and test a clean consumer build on every advertised platform.

The game developer selects a package through Zig's dependency manager. There is no global Zengy package catalog or publication command. Official and community packages follow the same SDK extension contracts.

## See also

- [Create a package](README.md)
- [Using packages](../using-packages.md)

# Publishing packages

Publish an independently versioned source repository with a clear license, version tag, Zig manifest, README, tests, and examples. Document supported SDK versions, Zig toolchain, targets, public entrypoint, whether integration is static or native, native requirements, and known limitations. Pin source dependencies and test a clean consumer build on every advertised platform.

State SDK compatibility as a version range rather than an exact version. Before 1.0 the minor version is the breaking boundary, so `^0.4.0` means `>=0.4.0 <0.5.0`. Most official packages record this range in the `engine` field of a package-local `zengy.toml` (for example `engine = "^0.4.0"`); the SDK does not read that file, so the range is documentation that your tests against the exact SDK revision must back. Changing compatibility metadata or dependency pins of a published version requires a new package release.

The game developer selects a package through Zig's dependency manager. There is no global Zengy package catalog or publication command. Official and community packages follow the same SDK extension contracts.

## See also

- [Create a package](README.md)
- [Using packages](../using-packages.md)

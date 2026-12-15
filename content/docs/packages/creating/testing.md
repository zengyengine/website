# Testing packages

Validate behavior and lifecycle independently of the engine repository. Use the package's `zig build test` target and add a small external consumer project that declares the published artifact in `build.zig.zon`. Test normal use, duplicate or conflicting configuration, missing runtime capabilities, initialization rollback, owner cleanup, and headless behavior where supported. For physics, test against the actual target solver as well as mock or reference behavior. For shaders, add a GPU regression on a real adapter.

Test with the exact Zig toolchain and SDK revision your package supports, and ensure all examples match its public imports.

## See also

- [Package guide](README.md)
- [Using packages](../using-packages.md)

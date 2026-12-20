# Adding features

Start with a user-facing requirement and identify the existing public contract. Prefer a package for game-specific behavior; extend core only for reusable infrastructure or a missing contract. Keep provider-specific code behind the relevant service; add capability checks rather than pretending all backends support a new operation. Include lifecycle, failure and cleanup tests. For new runtime languages, implement a provider package with its own integration instructions; language-specific tooling belongs to that provider, not to the SDK. Document public behavior, not transient implementation plans.

## See also

- [Readme](README.md)

## Source reference

- [src/physics/backend/interface.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/backend/interface.zig)
- [src/scripting/scripting_host.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scripting/scripting_host.zig)
- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)

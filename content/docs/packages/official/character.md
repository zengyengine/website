# Character controller

> **Availability:** Optional static gameplay module; v0.2.0 (tag `v0.2.0`) targets SDK 0.4.x; v0.1.0 targets SDK 0.3.x.

The [Character package](https://github.com/zengyengine/character) provides backend-neutral 3D character movement, grounding, crouch clearance, moving-platform compensation, facing and visual interpolation. It is selected by the project and is not an exported module of the independent core SDK.

## Integration modes

- **Headless / custom backend:** Bind an implementation of `character.CharacterBackendVTable`, including the mock backend for deterministic tests.
- **Jolt Physics:** Use `character.JoltCharacterAdapter(physics_jolt)` with the provider's character extension.

## Build and registration

Call the package's `createZengyModule` factory from your `build.zig` with the project's SDK dependency; the module imports the SDK's `engine`, `scene` and `animation` modules. Register `character.module()` on the app; it provides `engine.character.controller/1`, which Navigation requires. Use compatible module instances from the same SDK dependency graph when combining packages. Run the package's own tests with `zig build test`.

## See also

- [Jolt physics](physics-jolt.md)
- [Animation](../../reference/animation.md)

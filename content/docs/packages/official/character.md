# Character controller

> **Availability:** Optional static gameplay module; compatible release publication is pending.

The [Character package](https://github.com/zengyengine/character) provides backend-neutral 3D character movement, grounding, crouch clearance, moving-platform compensation, facing and visual interpolation. It is selected by the project and is not an exported module of the independent core SDK.

## Integration modes

- **Headless / custom backend:** Bind an implementation of `character.CharacterBackendVTable`, including the mock backend for deterministic tests.
- **Jolt Physics:** Use `character.JoltCharacterAdapter(physics_jolt)` with the provider's character extension.

Use compatible module instances from the same SDK dependency graph when combining packages.

## See also

- [Jolt physics](physics-jolt.md)
- [Animation](../../reference/animation.md)

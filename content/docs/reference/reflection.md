# Reflection and schemas

**Namespace:** `zengy.core.TypeRegistry`, `ReflectValue`

Register versioned component schemas with stable namespace/type names and field descriptors. `ReflectValue` represents scalar/array/object/optional/tagged values with clone, path get/set, equality and diff operations. `serializeWorldFiltered` selects entity and stable-type sets; null selection means all, empty means none. The current world snapshot format is v3 and stores persistent entity GUIDs, a GUID high-water mark, and entity-reference targets as GUIDs. Older world snapshot formats are rejected. References to absent regions remain pending in `World` and can be resolved after streaming. Registered component migrations upgrade schema versions; do not serialize pointers or backend handles. Plugin schema registration associates owners.

## Native reflection

**Namespace:** `zengy.core.reflection.native`, `zengy.core.reflection.patch`, `zengy.core.reflection.codec`

A Zig type opts in with a `pub const reflection` declaration. It sets `namespace`, `name` and `version`, and `fields` may set `min`, `max` and `read_only` for individual fields. The descriptor is derived at compile time from the type, so the declaration is the only metadata to maintain.

- `App.registerReflectedComponent(T)` registers the component and its flat schema in one call. Inside a plugin's `build`, the schema belongs to that plugin and is revoked when the plugin stops. Outside plugin hooks, including raw modules, the schema belongs to the core and lives until the registry is deinitialized.
- `patch.apply` and `patch.patchComponent` apply `path = value` entries. The full result is converted and validated before any write, and `patchComponent` commits through `World.set`, so change tracking and hooks run once. Paths use `.` between fields and numeric indexes for arrays. Optionals are transparent.
- `patch.resetToDefault` restores paths to the declared defaults, `patch.diffValues` lists the paths that differ, and `patch.equal` compares canonical values. Read-only paths are rejected by patches and resets.
- `codec.encodeTyped` and `codec.decodeTyped` store a checksummed envelope with the stable type identity and schema version. `codec.decodeMigrated` upgrades older versions through explicit `Migration` steps, one per version. Decoding enforces `Limits` for depth, payload size, string length and element count.
- Types whose representation is not structural declare `reflection_adapter`. See [Custom type adapters](../learn/fundamentals/custom-type-adapters.md).

Plugin schemas are revoked after the world's entities are destroyed, during shutdown or module rollback, so no component outlives its schema. Reflection of resources is not available yet.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)
- [Custom type adapters](../learn/fundamentals/custom-type-adapters.md)

## Source reference

- [src/core/reflection.zig](https://github.com/zengyengine/zengy/blob/main/src/core/reflection.zig)
- [src/core/reflection/native.zig](https://github.com/zengyengine/zengy/blob/main/src/core/reflection/native.zig)
- [src/core/reflection/patch.zig](https://github.com/zengyengine/zengy/blob/main/src/core/reflection/patch.zig)
- [src/core/reflection/codec.zig](https://github.com/zengyengine/zengy/blob/main/src/core/reflection/codec.zig)
- [src/core/tests/reflection_native_tests.zig](https://github.com/zengyengine/zengy/blob/main/src/core/tests/reflection_native_tests.zig)
- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/main/src/core/app.zig)

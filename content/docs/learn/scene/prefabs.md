# Prefabs

Reuse a collection of entities as one authored object.

`PrefabLibrary` stores portable prefab definitions with local IDs, hierarchy, schema-versioned component blobs, overrides and nested prefabs. Prepare an instantiation before committing it to a world. Use JSON or the supported cooked format (the JSON format cannot express nested prefabs yet); schema registration is needed for serializable components. Prefab diffs and three-way merges are entity-level, not automatic field-level conflict resolution. Test instantiation and cleanup before authoring many instances.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/scene/prefab/prefab.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/prefab/prefab.zig)
- [src/scene/prefab/json_loader.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/prefab/json_loader.zig)
- [src/scene/prefab/cooked.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/prefab/cooked.zig)

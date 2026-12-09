# Components

**Namespace:** `zengy.core.world`

Register with `app.registerComponent(T)` or `world.registerComponent(T)`. Dynamic raw storage has descriptor and alignment contracts (maximum component alignment 64). `enableChangeTracking(T)`, `markChanged`, `removedSince` support incremental systems. Component hooks cover add/insert/replace/remove/despawn. Do not use raw setters to bypass required lifecycle or retain pointers across structural mutation.

A component whose type declares `pub const reflection` can instead use `app.registerReflectedComponent(T)`, which also registers its schema. Its fields, bounds and read-only policies come from that declaration. See [Reflection and schemas](reflection.md).

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)
- [Reflection and schemas](reflection.md)

## Source reference

- [src/core/world.zig](https://github.com/zengyengine/zengy/blob/main/src/core/world.zig)

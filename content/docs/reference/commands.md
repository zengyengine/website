# Deferred commands

**Namespace:** `zengy.core.CommandBuffer`

`spawn() !EntityHandle` returns a pending handle, `isPending(entity)` identifies it, `set(entity,T,value)`, `remove(entity,T)`, `despawn(entity)` and `emit(envelope)` queue operations. `apply(world,events)` commits at the appropriate barrier. Pending handles are not ordinary live world handles. Avoid manually applying a scheduler-owned buffer inside a system; propagate errors rather than discard failed operations.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/commands.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/commands.zig)

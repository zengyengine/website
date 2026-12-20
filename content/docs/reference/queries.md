# Queries

**Namespace:** `World.query(spec)`, `SystemContext.query(spec)`

Specs declare `.read`, `.write` and applicable filters; returned query owns a borrow and must be deinitialized. `next()` gives rows with typed read/write access. Write only through declared mutable access; use command buffers for structural mutations. Change/removal cursors are stage-dependent. Skipped systems advance their cursor rather than replaying old changes on enable.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/world.zig)
- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/scheduler.zig)

# Queries

Find entities by component composition.

Create a query with `ctx.query(.{ .read = .{Health} })`. Iterate using `next()`, then `row.read(Health)`; defer `deinit()`. Use `.write` for mutation instead of casting a const pointer. A query borrows component storage; never keep row pointers beyond their lifetime or spawn/despawn directly during a conflicting borrow. Queue structural changes in the command buffer. Change tracking is opt-in for relevant component types; use the system cursor for removal tracking.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/world.zig](https://github.com/zengyengine/zengy/blob/main/src/core/world.zig)
- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/main/src/core/scheduler.zig)

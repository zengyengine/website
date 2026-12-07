# Collision events

React to contacts without polling every entity pair.

The core defines collision start/end, sensor entry/exit, contact force and sleep/wake event types. `CollisionEventsEnabled` can opt in where supported. `PhysicsService.tickEvents()` exposes non-destructive per-tick storage; consume it at the appropriate fixed-update stage. The bus also publishes named events such as `physics.collision_started` in the reference example. The Jolt backend wires event draining and clearing; validate event delivery with the selected provider and configuration.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/collision/events.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/collision/events.zig)
- [src/physics/systems/sync.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/systems/sync.zig)
- [examples/physics/free_fall.zig](https://github.com/zengyengine/zengy/blob/main/examples/physics/free_fall.zig)

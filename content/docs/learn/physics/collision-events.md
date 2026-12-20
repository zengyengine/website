# Collision events

React to contacts without polling every entity pair.

The core defines collision start/end, sensor entry/exit, contact force, sleep/wake and joint-broken event types. Events are delivered by default; set `CollisionEventsEnabled{ .enabled = false }` on an entity to suppress events that involve it. `PhysicsService.tickEvents()` exposes non-destructive per-tick storage; consume it at the appropriate fixed-update stage. The physics events system also posts named bus events: `physics.collision`, `physics.collision_started`, `physics.collision_ended`, `physics.sensor_entered`, `physics.sensor_exited`, `physics.contact_force`, `physics.body_sleeping`, `physics.body_woke_up` and `physics.joint_broken`. The Jolt backend wires event draining and clearing; validate event delivery with the selected provider and configuration.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/collision/events.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/collision/events.zig)
- [src/physics/systems/sync.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/systems/sync.zig)
- [examples/physics/free_fall.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/free_fall.zig)

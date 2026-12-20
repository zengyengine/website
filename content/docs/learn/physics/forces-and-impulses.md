# Forces and impulses

Apply sustained acceleration or an immediate velocity change.

Set `ExternalForce` (force, torque, optional persistent flag) or `ExternalImpulse` (linear and angular impulse) on an entity. The physics sync phase consumes one-shot values. The service also provides `applyEntityForce` and `applyEntityImpulse` for fixed systems.

```zig
try app.world.set(body, zengy.physics.ExternalImpulse, .{ .impulse = .{ 2, 4, 0 } });
```
Jolt exposes force, impulse and velocity callbacks. Apply continuous forces per fixed step rather than per render frame, and avoid writing conflicting velocity/pose values in unrelated systems. A `Velocity` you write on a dynamic body is pushed to the provider at the next sync; if the provider rejects it transiently, the edit is retried on later ticks instead of being overwritten by the solver's velocity.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/world/physics_world.zig)

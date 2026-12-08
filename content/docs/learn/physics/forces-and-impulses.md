# Forces and impulses

Apply sustained acceleration or an immediate velocity change.

Set `ExternalForce` (force, torque, optional persistent flag) or `ExternalImpulse` (linear and angular impulse) on an entity. The physics sync phase consumes one-shot values. The service also provides `applyEntityForce` and `applyEntityImpulse` for fixed systems.

```zig
try app.world.set(body, zengy.physics.ExternalImpulse, .{ .impulse = .{ 2, 4, 0 } });
```
Jolt exposes force, impulse and velocity callbacks. Apply continuous forces per fixed step rather than per render frame, and avoid writing conflicting velocity/pose values in unrelated systems.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/components.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/world/physics_world.zig)

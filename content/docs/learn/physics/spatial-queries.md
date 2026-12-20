# Spatial queries

Find physical objects along a ray or in a volume.

```zig
const physics = zengy.physics;
const service = app.resources.get(physics.PhysicsService) orelse return error.MissingPhysicsService;
if (try service.raycast(.{ .origin = .{ 0, 5, 0 }, .direction = .{ 0, -1, 0 }, .max_distance = 10 })) |hit| {
    _ = hit.entity;
}
```
A null hit is different from `MissingPhysicsBackend` or `UnsupportedPhysicsCapability`. `raycastAll` and `overlapSphere` use caller buffers and report truncation; the Jolt backend wires multi-hit rays, shape casts, overlap, closest-point and intersection callbacks. Inspect the selected provider's capabilities and handle unsupported operations.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/queries/queries.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/queries/queries.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/world/physics_world.zig)
- [examples/physics/spatial_queries.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/spatial_queries.zig)

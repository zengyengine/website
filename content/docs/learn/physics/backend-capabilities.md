# Backend capabilities

Select features by what the provider actually implements.

| Operation | Jolt backend wiring |
| --- | --- |
| Rigid bodies, shapes and separate colliders | Implemented |
| Pose, velocity, forces, impulses and sleep | Implemented |
| Single and multi-hit rays, shape casts and overlaps | Implemented |
| Joint lifecycle and break state | Implemented |
| Event draining, contact hooks and debug draw | Implemented |
| Sensors, sleeping and CCD | Implemented |
| Shape assets (convex hull, triangle mesh, heightfield, compound) | Implemented |
| Character controller extension | Static integration only; not advertised as a dynamic plugin |

This table describes callbacks wired in the current provider vtable; verify actual feature behavior with the package tests and runtime capabilities.

`getCapabilities()` returns advertised flags; `requireCapabilities()` returns `MissingPhysicsBackend` or `UnsupportedPhysicsCapability` when a required flag is absent; `supportsSeparateColliders()` checks the independent collider contract. Some optional callbacks are not represented by flags. The `raycast` flag is not a guarantee of multi-hit support (`raycast_all` is separate); inspect the operation and handle explicit errors. The Jolt wrapper advertises `sensors`, `sleeping` and `ccd`, but not `vehicles`, `soft_bodies` or `is_2d`. The reference backend in `examples/physics` is for tests and demos, not equivalent to a production solver.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [physics-jolt/src/physics_jolt.zig](https://github.com/zengyengine/physics-jolt/blob/main/src/physics_jolt.zig)
- [src/physics/capabilities.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/capabilities.zig)

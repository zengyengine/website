# Physics interpolation

Smooth visual movement between fixed ticks.

`PhysicsInterpolation` keeps previous/current poses and an interpolated presentation pose for dynamic bodies. Use fixed simulation transforms for gameplay and queries; use presentation transforms for rendering. Do not feed interpolated values back to the solver. `SetInterpolate` updates presentation after simulation and, when the entity has a `PresentationTransform3D` that no other system owns, writes the interpolated pose there. `PhysicsConfig.interpolation = false` disables it. Teleportation or provider changes require history reset; `PhysicsService.teleport` moves the body and resets the history in one call. Validate render consumer behavior when using mixed transform components.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/systems/sync.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/systems/sync.zig)
- [src/scene/incremental.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/incremental.zig)

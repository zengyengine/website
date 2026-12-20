# Transforms

Position and orient objects in your world.

```zig
const Transform = zengy.scene.graph.incremental.LocalTransform3D;
try app.world.set(entity, Transform, .{ .translation = .{ 0, 2, 0 } });
```
Local transforms are relative to parents; global transforms are derived. 3D rotation is a quaternion `(x,y,z,w)`. The renderer also accepts a standalone `render_3d.Transform3D` with Euler rotation, but only as a fallback: an entity's `PresentationTransform3D` (when active) or `GlobalTransform3D` wins. Do not assume every consumer uses it interchangeably with scene local transforms. Physics uses local scene transforms; presentation interpolation is separate from simulation.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/scene/incremental.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/incremental.zig)
- [src/renderer/render_3d/render_3d.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/render_3d.zig)

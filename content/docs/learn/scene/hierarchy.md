# Hierarchy

Attach a weapon or decoration to a parent object.

```zig
const graph = zengy.scene.graph.graph;
try graph.reparent(&app.world, sword, hand, .{ .preserve_world = false });
try graph.despawnNode(&app.world, hand, .orphan);
```

Use scene graph `reparent` to change parent links, with cycle checking and an option to preserve world transform. The link is the `graph.ChildOf` relation in the world's relation registry; read it with `parentOf` and `children`. Decide what happens on deletion using `despawnNode` policies (`cascade`, `orphan`, `reparent_to_parent`); a plain `World.despawn` of a parent leaves its children as roots. Let the transform propagation systems update derived global values; avoid writing derived transforms as independent authoritative data.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/scene/graph.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/graph.zig)
- [src/scene/incremental.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/incremental.zig)

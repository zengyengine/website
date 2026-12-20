# Relationships

Model ownership, groups and links without embedding raw pointers.

Declare a relation type with `pub const relationship = .{ ... }` and register it with `App.registerRelationship`; edges then live in the world's relation registry (`app.world.relations`):

```zig
const Equipped = struct {
    pub const relationship = .{ .source = .one }; // an item has at most one holder
};
try app.registerRelationship(Equipped);
_ = try app.world.relations.connect(Equipped, sword, hero);
var held = app.world.relations.relatedFrom(Equipped, hero);
while (held.next()) |item| _ = item;
```

Options are `source`/`target` cardinality (`.one` or `.many`), `allow_cycles`, a stable `id` for saved data (the default is the Zig type name), and `on_target_despawn`: `.detach` (default) removes edges to a despawned target, `.cascade` despawns their sources too, and `.reject` makes `World.despawn` fail with `error.RelationshipTargetInUse` while sources remain. A relation registered while a plugin builds is unloaded with that plugin. `zengy.core.RelationshipSet(Relation)` is the standalone container behind the registry.

Scene parent-child links are the `ChildOf` relation of the same registry, but edit them through the scene graph (`reparent`, `despawnNode`) so transforms stay consistent. A relationship does not automatically define gameplay ownership or save behavior; choose its despawn policy deliberately.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/relationships.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/relationships.zig)
- [examples/relationships/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/relationships/main.zig)
- [src/scene/graph.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/graph.zig)

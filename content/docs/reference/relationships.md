# Relationships

**Namespace:** `zengy.core.RelationshipSet(Relation)`

Typed relationship sets represent edges between entities. Use their own insertion/removal/traversal contracts; scene hierarchy has separate cycle and transform rules. Clean up links when entity lifetimes end; serialize stable identities instead of raw handles.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/relationships.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/relationships.zig)
- [src/scene/graph.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scene/graph.zig)

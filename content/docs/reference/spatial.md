# Spatial queries

**Namespace:** `zengy.spatial`

Types `Aabb2`, `Aabb3`, `Ray2`, `Ray3`, `Sphere3`, `Obb3`, `Plane3`; functions `rayAabb2/3`, `raySphere3`, `rayPlane3`, `rayObb3`, `intersectsAabbSphere`. `SpatialHash2D.init(allocator,cell_size,max_cells_per_item)`, `insert(id,bounds)`, `remove(id)`, `query(bounds,output)`, `deinit`. CPU bounds queries are independent of rigid-body solver state.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/spatial.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/spatial.zig)

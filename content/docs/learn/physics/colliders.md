# Colliders

Describe the shape of an entity for physics.

Available primitive shapes are box (half-extents), sphere (radius) and capsule (radius and half-height). `Collider` has local translation and quaternion rotation. Supply positive finite dimensions. Visual mesh and collider are independent: a mesh alone does not collide. `ColliderOf` attaches a collider entity to a body for multi-collider setups, but neither official backend implements separate collider lifecycle in this revision. Complex mesh/heightfield and convex hull shapes are not in the core union.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/components.zig)
- [src/physics/backend/interface.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/backend/interface.zig)

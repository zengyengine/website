# Colliders

Describe the shape of an entity for physics.

Available primitive shapes are box (half-extents), sphere (radius), capsule (radius and half-height) and cylinder (radius and half-height). `Collider` has local translation and quaternion rotation. Supply positive finite dimensions. Visual mesh and collider are independent: a mesh alone does not collide. `ColliderOf` attaches a collider entity to a body for multi-collider setups when the provider implements separate colliders (`supportsSeparateColliders()`; the Jolt provider does). Convex hulls, triangle meshes, heightfields and compounds are shape assets: create one with `PhysicsService.createShape` on a provider that advertises `shape_assets`, then use the returned handle as the `.asset` shape. `destroyShape` returns `ShapeInUse` while a body or collider still references it.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/backend/interface.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/backend/interface.zig)

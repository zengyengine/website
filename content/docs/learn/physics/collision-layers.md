# Collision layers

Separate gameplay categories such as player and world.

`CollisionLayers` stores a 32-bit membership mask and a filter mask; two descriptors interact when both masks accept the opposite membership. `QueryFilter.layers` restricts queries independently. Test actual provider behavior; the Jolt package tests cover contact filtering, per-collider layers in compound bodies and layer-filtered queries. Do not use render layers as a substitute for physics layers.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/queries/queries.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/queries/queries.zig)
- [physics-jolt/src/jolt_c_api.cpp](https://github.com/zengyengine/physics-jolt/blob/main/src/jolt_c_api.cpp)

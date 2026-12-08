# Jolt physics

> **Availability:** Native optional provider; v0.1.0 is published for SDK v0.3.0.

Jolt 5.7.0 is the primary native solver. The official package has its own build, tests, SDK compatibility pin and release metadata. Install a published compatible release with `zengy add physics-jolt`. The backend wires rigid bodies, separate colliders and shapes, forces, impulses, sleep, multi-hit rays, shape casts, overlaps, joint lifecycle, event draining, contact hooks and debug draw. Consult the actual provider capabilities and tests for feature-specific limitations; the whole upstream Jolt API is not exposed automatically.

## See also

- [Using Packages](../using-packages.md)
- [Backend Capabilities](../../learn/physics/backend-capabilities.md)

## Source reference

- [physics-jolt/build.zig.zon](https://github.com/zengyengine/physics-jolt/blob/main/build.zig.zon)
- [physics-jolt/src/physics_jolt.zig](https://github.com/zengyengine/physics-jolt/blob/main/src/physics_jolt.zig)
- [physics-jolt/src/plugin_entry.zig](https://github.com/zengyengine/physics-jolt/blob/main/src/plugin_entry.zig)

# Extending physics

Build a solver-independent gameplay package.

Schedule work in `.fixed_update` after `physics.SetSyncIn.name` and before `physics.SetStep.name` when applying forces to synchronized bodies. Check `PhysicsService.hasBackend()` and capabilities, handle unsupported errors and query truncation. The `ExplosionPlugin` example uses `overlapSphere` and `applyEntityImpulse` with a reference backend; the Physics Jolt package reports the `overlap` capability, but other backends may not, so check it before querying. A solver author implements `PhysicsBackendVTable` (mandatory lifecycle, poses, step; optional callbacks) or the versioned native slot. Never expose native pointer handles as ECS identity. Gameplay contact hooks are registered through the Zig `PhysicsService` contract (`registerContactHook`); the C consumer API (`engine.physics.c_api/2`) does not register them, and a native backend receives them through the slot's optional `set_hooks` entry.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/physics/backend/interface.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/backend/interface.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/world/physics_world.zig)
- [examples/physics/explosion_plugin.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/explosion_plugin.zig)

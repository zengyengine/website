# Physics API

**Namespace:** `zengy.physics`

Components: `RigidBody`, `Collider`, `ColliderOf`, `Velocity`, `ExternalForce`, `ExternalImpulse`, `GravityScale`, `MassProperties`, `PhysicsMaterial`, `CollisionLayers`, `Sensor`, `LockedAxes`, `Sleeping`, `BodyEnabled`, `Ccd`, `PhysicsInterpolation`, `CollisionEventsEnabled`, `Joint` and internal managed handles. `ColliderShape` variants: `box`, `sphere`, `capsule`, `cylinder` and `asset` (a `PhysicsShapeHandle` from `createShape`). `JointKind` variants: `fixed`, `hinge`, `slider`, `ball` and `distance`, with optional `break_force`/`break_torque`. `PhysicsConfig` sets gravity, capacities, substeps and worker threads. `PhysicsService`: `hasBackend`, `getCapabilities`, `requireCapabilities`, `supportsSeparateColliders`, `bodyHandleFor`, `colliderHandleFor`, `jointHandleFor`, `setEntityVelocity`, `applyEntityForce`, `applyEntityImpulse`, `applyEntityTorque`, `teleport`, `raycast`, `raycastAll`, `shapeCast`, `shapeCastAll`, `overlapSphere`, `overlapBox`, `overlapCapsule`, `overlapShape`, `closestPoint`, `intersects`, `createJoint`, `destroyJoint`, `isJointBroken`, `registerContactHook`, `tickEvents`. Handles validate generation/epoch. Optional operations return `error.UnsupportedPhysicsCapability` when `BackendCapabilities` lacks the flag, and `error.MissingPhysicsBackend` without a backend; a query miss is `null`. Shape casts, joints, contact hooks and character controllers depend on the backend's capabilities. The current native physics backend ABI (`cabi.ABI_VERSION`) is 6.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/physics/physics.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/physics.zig)
- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/world/physics_world.zig)
- [src/physics/backend/cabi.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/backend/cabi.zig)

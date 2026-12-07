# Kinematic bodies

Move controlled objects without ordinary dynamic authority.

`RigidBody.kinematic_mode` selects position-based or velocity-based behavior. Position-based sync uses a kinematic target when supported, otherwise pose setting; velocity mode uses `Velocity`. Jolt provides kinematic target and velocity operations. Moving platforms and doors need integration tests for contacts and motion.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/fhorray/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/src/physics/components.zig)
- [packages/physics/jolt/src/physics_jolt.zig](https://github.com/fhorray/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/packages/physics/jolt/src/physics_jolt.zig)

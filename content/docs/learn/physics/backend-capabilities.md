# Backend capabilities

Select features by what the provider actually implements.

| Operation | Jolt backend wiring |
| --- | --- |
| Rigid bodies, shapes and separate colliders | Implemented |
| Pose, velocity, forces, impulses and sleep | Implemented |
| Single and multi-hit rays, shape casts and overlaps | Implemented |
| Joint lifecycle and break state | Implemented |
| Event draining, contact hooks and debug draw | Implemented |

This table describes callbacks wired in the current provider vtable; verify actual feature behavior with the package tests and runtime capabilities.

`getCapabilities()` returns advertised flags; `supportsSeparateColliders()` checks the independent collider contract. Some optional callbacks are not represented by flags. `raycast` flag is not a guarantee of multi-hit support; inspect the operation and handle explicit errors. CCD and sleeping flags are not advertised by the official wrappers. The reference backend is for tests and demos, not equivalent to a production solver.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [packages/physics/jolt/src/physics_jolt.zig](https://github.com/fhorray/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/packages/physics/jolt/src/physics_jolt.zig)
- [src/physics/capabilities.zig](https://github.com/fhorray/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/src/physics/capabilities.zig)

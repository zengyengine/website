# Pose blending

Blend two local poses using a normalized weight.

`zengy.animation.blendPose(from, to, weight, output)` combines matching poses. Translation and scale interpolate linearly; rotation uses quaternion interpolation. Ensure identical skeleton ordering and compatible slice lengths. State transitions, layers and animation graphs are higher-level package logic, not automatic functionality.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/main/src/core/animation.zig)

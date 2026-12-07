# Bouncing bodies

> **Availability:** SDK / reference physics

From a checkout run `zig build run-physics-scenes` and `zig build test-physics-scenes`. Study `free_fall.zig`: floor is a static box, three dynamic boxes have distinct gravity scales. Expected: full-gravity box rests on floor, zero-gravity box stays still. The test uses a reference backend, not Jolt. Use `run-visual-physics -Dzengy-profile=desktop` for the visual showcase with its actual configured backend.

## See also

- [Readme](../README.md)

## Source reference

- [examples/physics/free_fall.zig](https://github.com/zengyengine/zengy/blob/main/examples/physics/free_fall.zig)
- [examples/physics/visual.zig](https://github.com/zengyengine/zengy/blob/main/examples/physics/visual.zig)

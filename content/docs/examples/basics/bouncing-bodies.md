# Bouncing bodies

> **Availability:** SDK / reference physics

From a checkout run `zig build run-physics-scenes` and `zig build test-physics-scenes`. Study `free_fall.zig`: floor is a static box, three dynamic boxes have gravity scales 1, 0.25 and 0. Expected: full-gravity box rests on floor, quarter-gravity box falls more slowly, zero-gravity box stays still, and a `CollisionStarted` event fires. The test uses the example's reference backend, not Jolt. Use `zig build run-visual-physics -Dzengy-profile=desktop` for the visual showcase, which drives the same reference backend.

## See also

- [Readme](../README.md)

## Source reference

- [examples/physics/free_fall.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/free_fall.zig)
- [examples/physics/visual.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/visual.zig)

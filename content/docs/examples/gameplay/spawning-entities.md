# Spawning entities

> **Availability:** SDK / headless

Run `zig build run-headless`. The example creates 1,000 entities and updates position from velocity. Adapt it to spawn a batch of items using `World.spawnBundle` or queue a spawn inside a system through `CommandBuffer`. Test handle validity after despawn; never modify borrowed storage directly.

## See also

- [Readme](../README.md)

## Source reference

- [examples/headless-ecs/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/headless-ecs/main.zig)
- [src/core/commands.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/commands.zig)

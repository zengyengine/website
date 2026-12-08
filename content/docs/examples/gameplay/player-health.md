# Player health

> **Availability:** SDK / headless

Run `zig build run-gameplay-plugins`. The attributes example registers a component and exposes `applyDamage`. Spawn an entity with attributes, call the damage function, then assert the resulting value. Add a game-owned death condition; do not assume a damage framework exists in the engine. Use tests to cover missing entities and boundaries.

## See also

- [Readme](../README.md)

## Source reference

- [examples/gameplay-plugins/plugins.zig](https://github.com/zengyengine/zengy/blob/main/examples/gameplay-plugins/plugins.zig)
- [examples/gameplay-plugins/main.zig](https://github.com/zengyengine/zengy/blob/main/examples/gameplay-plugins/main.zig)

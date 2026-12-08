# Sensors and triggers

Represent a non-solid region such as a pickup zone.

The `Sensor` component and `SensorEntered`/`SensorExited` contracts allow a provider to report overlap without physical response. Neither official solver currently advertises sensors. The reference backend demonstrates the contract in headless scenes. Until a production provider implements it, use a game-owned spatial test for simple trigger regions. Track previous/current membership to emit enter and exit only once.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/components.zig)
- [src/physics/collision/events.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/collision/events.zig)
- [examples/physics/kinematic_and_sensors.zig](https://github.com/zengyengine/zengy/blob/main/examples/physics/kinematic_and_sensors.zig)

# Sensors and triggers

Represent a non-solid region such as a pickup zone.

The `Sensor` component and `SensorEntered`/`SensorExited` contracts allow a provider to report overlap without physical response. Check the `sensors` and `sensor_events` capability flags; the Jolt provider advertises both, including sensors on separate `ColliderOf` collider entities. Sensor contacts arrive as `physics.sensor_entered` and `physics.sensor_exited` bus events. Spatial queries skip sensors unless `QueryFilter.include_sensors` is true. The reference backend demonstrates the contract in headless scenes. Without a sensor-capable provider, use a game-owned spatial test and track previous/current membership to emit enter and exit only once.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/components.zig)
- [src/physics/collision/events.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/collision/events.zig)
- [examples/physics/kinematic_and_sensors.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/kinematic_and_sensors.zig)

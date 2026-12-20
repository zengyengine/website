# Physics sandbox

> **Availability:** SDK / demo

Run `zig build run-visual-physics -Dzengy-profile=desktop` in a provisioned checkout. The showcase loads six JSON scenes from `examples/physics/scenes/` (gravity and bounce with a radial explosion, a kinematic platform, sensors, force fields, spatial queries and locked axes). Keys `1` to `6` or `Tab` select a scene, Space triggers its action, R reloads it, F1 toggles the panel, and the free camera uses WASD/QE with Shift and the right mouse button (see source for controls). Compare against `run-physics-scenes` and `test-physics-scenes`. Both use the example's reference backend; a production Jolt sandbox needs a compatible Jolt provider, and should check the backend's reported capabilities before relying on a query or event. Do not conflate the demo backend with installed Jolt.

## See also

- [Readme](../README.md)

## Source reference

- [examples/physics/visual.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/visual.zig)
- [examples/physics/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/physics/main.zig)

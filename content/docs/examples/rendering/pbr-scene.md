# PBR scene

> **Availability:** SDK / desktop

Run `zig build run-visual-pbr -Dzengy-profile=desktop`. Press F1 to show the rendering controls; with the panel hidden, fly the free camera with WASD (Shift to sprint, Q/E down/up) while dragging the right mouse button. Inspect material registry, camera, lights, environment and shadows. Change one roughness value or directional light setting, observe the result, then compare a fixed capture: `zig build capture-check -Dzengy-profile=desktop` renders the demo's fixed scenarios and compares them with the goldens in `tests/golden/visual-pbr` (`capture-update` rewrites them). Keep the same camera and exposure to isolate the change.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-pbr/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-pbr/main.zig)
- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/pbr.zig)

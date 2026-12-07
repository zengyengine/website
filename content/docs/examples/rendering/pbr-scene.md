# PBR scene

> **Availability:** SDK / desktop

Run `zig build run-visual-pbr -Dzengy-profile=desktop`. Inspect material registry, camera, lights, environment and shadows. Change one roughness value or directional light setting, observe the result, then compare a fixed capture. Keep the same camera and exposure to isolate the change.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-pbr/main.zig](https://github.com/zengyengine/zengy/blob/main/examples/visual-pbr/main.zig)
- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/main/src/renderer/render_3d/pbr.zig)

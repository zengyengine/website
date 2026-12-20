# Camera follow

> **Availability:** SDK / desktop

Start with `zig build run-visual-camera -Dzengy-profile=desktop`. Inspect how the camera entity uses `CameraPose`, `Projection` and `CameraRig`. The camera module's built-in follow rig moves any camera with a `CameraRig` toward its `target` plus `offset` (scaled by `zoom`) in `.post_update`, after scene transform propagation; it smooths by `response`, clamps to optional `bounds`, and snaps on a new target, on `reset()` or past `teleport_distance`. Set `target` to the player and tune `offset`, `look_offset` and `response`; call `zoomBy` for wheel zoom. Press `1`/`2` in the demo to switch between perspective and orthographic projection, which suits a top-down camera. Test target despawn (the rig clears its target) and camera cuts with `reset()`.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-camera/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-camera/main.zig)
- [src/renderer/camera/camera.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/camera/camera.zig)

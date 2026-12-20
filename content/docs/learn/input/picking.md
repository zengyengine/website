# Picking

Convert a pointer into a target in the world.

Use camera `viewportToWorld` to create a world ray. Use the picking subsystem or a physics raycast when a compatible backend is active; these are different sources of hit data. Enable the desktop `editor_tools` composition if using built-in picking helpers. Decide whether UI consumes the pointer first, then act on a valid entity handle. A ray can miss; do not unwrap the result blindly.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/interaction/picking/picking.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/interaction/picking/picking.zig)
- [src/renderer/camera/camera.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/camera/camera.zig)

# Moving player

> **Availability:** Beginner / script

Use the first game starter; change the speed to 200 and change the rectangle color. Add a second rectangle inside `update(dt)` at a fixed position. Then add bounds clamping with `max(0, min(x, 1280 - 64))` and the equivalent Y bound. Expected: movement independent of frame rate and the player stays inside the window. This is a screen-space prototype, not physics.

## See also

- [Readme](../README.md)

## Source reference

- [tools/cli/project.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/project.zig)

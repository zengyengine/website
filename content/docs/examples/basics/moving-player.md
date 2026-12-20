# Moving player

> **Availability:** Beginner / Zig starter

Use the [first game starter](../../getting-started/first-game.md). In `src/game.zig`, `Player.move` moves the 16-pixel player at 160 units per second, keeps diagonal speed equal, and clamps it to the 640 by 360 logical viewport below the help line (`x` in 0..624, `y` in 28..344). Change the speed to 200 and update the movement test, then change the player color in `draw` in `src/main.zig`. Draw a second rectangle at a fixed position. Run `zig build test` and `zig build run`. Expected: movement independent of frame rate and the player stays inside the viewport. This is a screen-space prototype, not physics.

## See also

- [Readme](../README.md)

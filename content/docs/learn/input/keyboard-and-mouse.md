# Keyboard and mouse

Read held inputs and one-frame transitions.

The public `zengy.platform.window.InputService` exposes keyboard, pointer, scroll and button input. For Zig, read the `zengy.platform.input.KeyInput` and `MouseInput` resources (`ctx.resources.get(input.KeyInput)`), which offer `pressed`, `justPressed` and `justReleased`, and use the window service for raw state. Python scripts on the `scripting-python` provider check held input with `zengy.input.is_key_down(Key.W)`. Distinguish a held button (movement) from a newly pressed button (toggle). Headless input can be injected for tests; physical devices require a desktop provider.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/platform/window/window.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/platform/window/window.zig)
- [src/platform/input/input.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/platform/input/input.zig)

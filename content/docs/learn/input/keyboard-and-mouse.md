# Keyboard and mouse

Read held inputs and one-frame transitions.

The public `zengy.platform.window.InputService` exposes keyboard, pointer, scroll and button input. In the embedded Python starter, `zengy.input.is_key_down(Key.W)` checks held input. For Zig, use the typed input API and the window service for raw state. Distinguish a held button (movement) from a newly pressed button (toggle). Headless input can be injected for tests; physical devices require a desktop provider.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/platform/window/window.zig](https://github.com/zengyengine/zengy/blob/main/src/platform/window/window.zig)
- [src/platform/input/input.zig](https://github.com/zengyengine/zengy/blob/main/src/platform/input/input.zig)

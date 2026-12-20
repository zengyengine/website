# HUD and menus

Build a HUD from game data and a pause menu from state.

Create nodes once, then update text or visibility from gameplay systems. Read health from a component, format it into a label, and let input/state systems control menu transitions. Use focus and hit testing for buttons. The runtime-ui package example demonstrates game-owned controls and deterministic spawning; there is no engine-owned editor panel registry.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [examples/plugins/runtime-ui/plugin.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/plugins/runtime-ui/plugin.zig)
- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)

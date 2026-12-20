# UI events

Connect an interaction to game behavior.

Set a button action string such as `game.play`; the UI tree publishes `ui.action` through the event bus. A Zig handler subscribes to that event and interprets the action payload; the script runtime forwards `on_ui_action(payload)` if defined. Verify payload format in the example. Avoid rebuilding the entire UI tree on each frame if stable nodes suffice.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)
- [examples/runtimes/zengy-runtime/src/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/main.zig)

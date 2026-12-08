# Simple UI

> **Availability:** SDK / desktop

Run `zig build run-visual-ui -Dzengy-profile=desktop`. Create a panel with a label and button; assign an action string; subscribe to `ui.action`. Update the label or a resource on click. For a headless smoke check use `zengy test-scenario`. Verify pointer hit testing and keyboard focus independently.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-ui/main.zig](https://github.com/zengyengine/zengy/blob/main/examples/visual-ui/main.zig)
- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/main/src/ui/ui_core.zig)

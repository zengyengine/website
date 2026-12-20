# Simple UI

> **Availability:** SDK / desktop

From an engine checkout, run `zig build run-visual-ui -Dzengy-profile=desktop -Dofficial-integrations=true` (the gallery also uses the official UI markup package); press `Tab` / `Shift+Tab` to cycle its eight scenes. Create a panel with a label and button; assign an action string; subscribe to `ui.action`. Update the label or a resource on click. For a headless check, drive the tree from a Zig test with `ui_core.test_harness.UiTestHarness` (`clickId`, `assertText`), or run the engine's headless UI examples with `zig build run-ui-example -Dexample=<name|index> -Dofficial-integrations=true`. Verify pointer hit testing and keyboard focus independently.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-ui/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-ui/main.zig)
- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)

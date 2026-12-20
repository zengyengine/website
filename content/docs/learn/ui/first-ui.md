# First UI

Create a simple label and button.

In an initialized Zig application with UI registered:

```zig
const ui = zengy.ui.core;
const tree = ui.treeOf(app) orelse return error.MissingUi;
const panel = try tree.createNode(null, .{ .id = "menu", .kind = .panel });
_ = try tree.createNode(panel, .{ .id = "play", .kind = .button, .text = "Play", .action = "game.play" });
```
`treeOf` returns the tree owned by the UI module's `UiRuntime` resource (the tree is not a resource of its own). The UI tree lays out and paints its nodes; desktop integration sends draw commands. Headless layout tests are possible without a window. Use node IDs for long-lived references instead of assuming raw indices remain valid.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)
- [examples/visual-ui/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-ui/main.zig)

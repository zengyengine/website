# Input actions

Map game intent independently of specific hardware.

Use `zengy.platform.input.advanced.Mapper(Action)` to bind actions such as move or interact. Keep action IDs stable across keyboard and controller bindings.

```zig
const input = zengy.platform.input;
const Action = enum { Move, Interact };
var actions = try input.advanced.Mapper(Action).init(.{
    .{ .kind = .vector2, .normalize = true }, // Move
    .{}, // Interact (button)
});
const gameplay = try actions.addContext(.{});
try actions.bind(.{ .action = .Move, .context = gameplay, .control = .{ .key = .key_d }, .component = .x });
try actions.bind(.{ .action = .Move, .context = gameplay, .control = .{ .gamepad_axis = .{ .axis = .left_stick_x } }, .component = .x });
try actions.bind(.{ .action = .Interact, .context = gameplay, .control = .{ .key = .key_e } });
try actions.bind(.{ .action = .Interact, .context = gameplay, .control = .{ .gamepad_button = .{ .button = .south } } });

// Each frame, after device polling and UI input:
const frame = input.advanced.Snapshot.capture(&device, &pads, true);
try actions.sample(&frame, dt);
const move = actions.state(.Move).value.vector2;
// At a fixed-tick boundary, drain one-shot edges:
while (actions.nextEvent()) |event| {
    if (event.action == .Interact and event.trigger == .pressed) {}
}
```

`device` is the window's `InputService` and `pads` the `Gamepads` resource. Consume the movement vector in your gameplay system and a press transition for one-shot interactions. Contexts with a priority and a `consume_controls` policy let a modal menu take input before gameplay. The mapper does no polling or file I/O: `rebind` replaces one binding, and `saveSettings`/`loadSettings` convert bindings to and from JSON, but rebinding UI and where settings are stored are game logic.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/platform/input/advanced.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/platform/input/advanced.zig)
- [examples/input-actions/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/input-actions/main.zig)

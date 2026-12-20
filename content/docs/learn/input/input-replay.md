# Input replay

Record a session for reproducible input tests.

`InputRecording` records transitions, pointer state and frame delta; `recordFrameWithGamepads` also captures gamepad slots. Use `playback()` and `step` or `stepWithGamepads` to replay. `rewind` resets the cursor; stop gamepad playback explicitly when returning to real devices. Input replay does not guarantee bit-identical physics or multiplayer rollback.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/platform/input/input.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/platform/input/input.zig)

# Animation events

Trigger gameplay at a point on a clip.

Add a `ClipEvent` with `time_s`, name and optional payload. `AnimationPlayer.advance` emits crossed events into a caller-provided array list. Process all crossed events if one frame spans several keys or loops. Define your own mapping to footstep audio or effects; do not assume events are automatically posted to the game bus.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/main/src/core/animation.zig)

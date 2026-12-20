# Animation events

Trigger gameplay at a point on a clip.

Add a `ClipEvent` with `time_s`, name and optional payload. `AnimationPlayer.advance` emits crossed events into a caller-provided array list. Process all crossed events if one frame spans several keys or loops. Define your own mapping to footstep audio or effects; do not assume events are automatically posted to the game bus.

The skeletal `animation` module's ECS `AnimationPlayer` is different: each crossed clip event is posted to the app `EventBus` under the event's name (or `"animation.event"`), with its payload or an `AnimationEventPayload`. A looping clip fires its `t = 0` events once per wrap in either direction, including when a step lands exactly on the loop start.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)
- [src/animation/systems.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/animation/systems.zig)

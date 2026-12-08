# Playback

Advance a clip and control its timeline.

`AnimationPlayer.advance(clip, delta_s, allocator, out_events)` advances time and appends crossed events; `seek` moves to a specified time. Playback supports once and looping modes, including reverse speed. Keep event storage bounded or clear it between updates. Stop advancing to pause. This player is CPU data, not an automatic renderer-bound component.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/main/src/core/animation.zig)

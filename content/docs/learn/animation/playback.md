# Playback

Advance a clip and control its timeline.

`AnimationPlayer.advance(clip, delta_s, allocator, out_events)` advances time and appends crossed events; `seek` moves to a specified time. Playback supports once and looping modes, including reverse speed. Keep event storage bounded or clear it between updates. Stop advancing to pause. This player is CPU data, not an automatic renderer-bound component.

The skeletal `animation` module has its own ECS `AnimationPlayer`, advanced by the module's systems on the `.frame` or `.fixed` clock. `play(clip_id, mode)` and `start` add an `ActiveAnimation` with its own `weight`, `speed` (negative plays backwards), `mode` and `paused` flag. A `.once` clip given a negative `speed` right after `start` plays backwards from the clip end and completes at `0.0`.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)
- [src/animation/player.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/animation/player.zig)

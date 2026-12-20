# Animation clips

Define a timed channel of keyframes.

`zengy.AnimationClip.init(allocator, duration_s)` creates a clip. `addTrack(bone_index, channel, keyframes)` registers sorted keyframes for translation, rotation or scale. `sample(time_s, pose)` writes into caller-provided transforms. Deinitialize clips; validate indices and sample within the duration. Use a clip for procedural object motion before tackling skeletal rendering.

The skeletal `animation` module has a separate `AnimationClip` addressed by `TargetId` (`targetIdFromName`, `targetIdFromPath`): `addVec3Track`, `addQuatTrack` and `addWeightsTrack` take key times, values and an `Interpolation` (step, linear or glTF cubic spline). `addWeightsTrack(target, times, values, stride, interp)` stores morph target weights, `stride` per key; glTF `weights` channels are imported this way. Register such clips with `AnimationService` and play them through its ECS `AnimationPlayer`.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)
- [src/animation/clip.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/animation/clip.zig)

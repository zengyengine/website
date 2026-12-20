# Pose blending

Blend two local poses using a normalized weight.

`zengy.animation.blendPose(from, to, weight, output)` combines matching poses. Translation and scale interpolate linearly; rotation uses quaternion interpolation. Ensure identical skeleton ordering and compatible slice lengths. State transitions, layers and animation graphs belong to the skeletal `animation` module, not to `blendPose`.

The ECS `AnimationPlayer` of the skeletal `animation` module blends its active clips by weight. By default (`blend_mode = .normalized`) weights are relative, so a single clip at any positive weight is applied in full. Set `blend_mode = .from_rest` to accumulate on the rest pose instead: with a total weight below 1 the pose stays partly at `AnimationRestPose` (identity TRS without one), a total of 0 gives the rest pose, and totals above 1 are normalized like the default mode. Morph weights blend from `MorphWeights.rest_weights` the same way. `Animator` controllers and `AnimationGraph` evaluation ignore this mode.

```zig
const animation = zengy.renderer.render_3d.animation;
var player = animation.AnimationPlayer{ .blend_mode = .from_rest };
player.play(clip_id, .looping);
if (player.get(clip_id)) |active| active.weight = 0.3; // 30% of the way from the rest pose
```

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)
- [src/animation/player.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/animation/player.zig)

# Animation

**Namespace:** `zengy.animation`

`AnimationClip.init(allocator,duration_s)`, `addTrack(bone_index,channel,keyframes)`, `addEvent`, `sample(time_s,pose)`, `deinit`; `AnimationPlayer.advance(clip,delta_s,allocator,out_events)`, `seek`; `Skeleton.init(allocator,bones)`, `bindPose`, `computeGlobalPose`, `deinit`; `blendPose(from,to,weight,output)`. All are CPU foundations, not a renderer-bound animation graph.

## ECS animation module

The separate public build module `animation` (`sdk.module("animation")`, imported as `@import("animation")`) is not re-exported by the `zengy` facade. It provides `TargetId`-addressed `AnimationClip`s, the `AnimationPlayer` and `AnimationTarget` components, `AnimationTransitions` crossfades, blend spaces, `AnimationStateMachine` and `Animator` controllers, layers and masks, `AnimationGraphAsset`/`GraphInstance` graphs, IK constraints, bone attachments, and root-motion extraction.

- `AnimationPlayer.blend_mode` selects how active clip weights combine. `.normalized` (default) treats weights as relative, so a single clip at any positive weight applies in full. `.from_rest` treats weights as absolute on top of the target's rest pose: a total weight below 1 stays partly at rest and 0 yields the rest pose. The rest pose comes from `AnimationRestPose` beside the `AnimationTarget` (set from the initial transform by `render_3d.spawnGltfScene`, identity otherwise). `AnimationGraph` evaluation and `Animator` controllers ignore this mode.
- `MorphWeights` beside an `AnimationTarget` receives morph-target weights from clip weights tracks (`AnimationClip.addWeightsTrack`), at most `MorphWeights.MAX_WEIGHTS` (64). `rest_weights` is the rest value for `.from_rest` players. With the 3D renderer present, extraction forwards the weights with the mesh draw (see `render_3d.MorphWeightsBinding`) and the PBR backend deforms meshes imported with glTF morph targets. Graphs and `Animator` controllers do not drive morph weights.
- `RootMotionDelta` has the combinators `weighted`, `then`, `blend`, `sanitized` and `between`. Graph evaluation carries a root-motion delta per value: set `GraphInstance.root_motion_target` (the `Animator` integration uses `Animator.root_bone_target`) and read `GraphInstance.root_motion` after evaluation. Built-in clip sampling accounts for loop wraps and blends combine deltas by their weights; custom nodes read `NodeContext.inputRootMotion` and report with `reportRootMotion`. `Animator.root_motion` holds the controller delta plus the registered graph's delta; apply it once to the owning transform.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)
- [src/animation/](https://github.com/zengyengine/zengy/tree/release/0.4/src/animation)

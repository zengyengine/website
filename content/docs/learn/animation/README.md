# Animation

CPU animation building blocks are available as `zengy.animation` (`zengy.AnimationClip`, `zengy.AnimationPlayer`, `zengy.Skeleton`). Full asset import, skinning and animation graphs are not implied by this API.

Skeletal animation is a separate module, `animation` (`sdk.module("animation")` in `build.zig`, also reachable as `zengy.renderer.render_3d.animation`). For a glTF scene with animations, `render_3d.spawnGltfScene` gives the scene root an ECS `AnimationPlayer`, its animated nodes `AnimationTarget` and `AnimationRestPose` components, and registers the clips with the `AnimationService` passed in its options. The module also provides `Animator` state machines, blend spaces, animation graphs, root motion, IK and morph target weights. Behavior worth knowing in 0.4:

- `AnimationPlayer.blend_mode = .from_rest` blends from the rest pose when clip weights sum below 1 (see [Pose blending](pose-blending.md)).
- With `Animator.root_bone_target` set, an Animator that runs a graph (`graph_handle`) gets root motion from the graph: each clip sampler reports a loop-aware delta, the graph combines the deltas with its blend weights, and the result is added once to `Animator.root_motion`. A looping clip inside the graph no longer makes the root jump back at a wrap.
- State machine time accumulates in double precision (`StateMachineRuntime.state_time_exact`), so states that loop for hours keep sampling at the right time.
- Two-bone IK (`solveTwoBone`, `TwoBoneIKConstraint`) changes the chain's current bend, so limbs authored slightly bent reach their target.
- glTF morph targets are imported: `weights` animation channels become clip weights tracks written into `MorphWeights`, and the PBR renderer applies the displacements in its vertex shaders before skinning (see [Meshes](../rendering/meshes.md)).

See [examples/visual-animation](https://github.com/zengyengine/zengy/tree/release/0.4/examples/visual-animation), [examples/visual-character-animation](https://github.com/zengyengine/zengy/tree/release/0.4/examples/visual-character-animation) and the headless [examples/animation-graph](https://github.com/zengyengine/zengy/tree/release/0.4/examples/animation-graph).

## Contents

- [Animation clips](animation-clips.md) — Define a timed channel of keyframes.
- [Playback](playback.md) — Advance a clip and control its timeline.
- [Skeletons](skeletons.md) — Represent a parent-before-child hierarchy of bones.
- [Pose blending](pose-blending.md) — Blend two local poses using a normalized weight.
- [Curves and easing](curves-and-easing.md) — Create smooth movement and transitions.
- [Animation events](animation-events.md) — Trigger gameplay at a point on a clip.

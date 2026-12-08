# Animation

**Namespace:** `zengy.animation`

`AnimationClip.init(allocator,duration_s)`, `addTrack(bone_index,channel,keyframes)`, `addEvent`, `sample(time_s,pose)`, `deinit`; `AnimationPlayer.advance(clip,delta_s,allocator,out_events)`, `seek`; `Skeleton.init(allocator,bones)`, `bindPose`, `computeGlobalPose`, `deinit`; `blendPose(from,to,weight,output)`. All are CPU foundations, not a renderer-bound animation graph.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/main/src/core/animation.zig)

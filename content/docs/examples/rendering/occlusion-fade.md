# Occlusion fade

> **Availability:** SDK / headless contract

Run `zig build run-occlusion-fade` and `zig build test-occlusion-fade`. The example calculates camera-to-focus segment intersection against occluder boxes and updates `FadeState.alpha`. Two optional adapters consume it: `OcclusionFadeCameraPlugin` feeds the sight line from the lowest-order active engine camera and an `OcclusionCameraFocus` entity, and `OcclusionFadePbrPlugin` switches each occluder's own PBR material (bound with `makePbrFadeBinding`) to blend mode with the faded alpha, then restores its original alpha and mode. Give each fading entity a unique material handle; the example does not implement complete transparency rendering. Verify fade restoration when the camera line is clear.

## See also

- [Readme](../README.md)

## Source reference

- [examples/plugins/occlusion-fade/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/plugins/occlusion-fade/main.zig)

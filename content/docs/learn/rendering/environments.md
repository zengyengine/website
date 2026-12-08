# Environments

Define sky and atmospheric appearance.

`SkyEnvironment` supports procedural and HDRI-related data, sky tint, ground albedo and exposure/rotation parameters. `FogSettings` and `VolumetricFogConfig` hold fog parameters. Choose scene-scale settings and test a fixed camera. Environment data does not automatically create physics or a time-of-day cycle. HDRI pixel ownership and upload must match the renderer path.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/main/src/renderer/render_3d/pbr.zig)
- [src/renderer/prism/features/atmosphere.zig](https://github.com/zengyengine/zengy/blob/main/src/renderer/prism/features/atmosphere.zig)

# Environments

Define sky and atmospheric appearance.

`SkyEnvironment` supports procedural and HDRI-related data, sky tint, ground albedo and exposure/rotation parameters. `FogSettings` and `VolumetricFogConfig` hold fog parameters. Choose scene-scale settings and test a fixed camera. Environment data does not automatically create physics or a time-of-day cycle. HDRI pixel ownership and upload must match the renderer path.

The PBR renderer builds its image-based lighting (diffuse irradiance and prefiltered reflections) from the sky selected by `SkyEnvironment.kind` (`procedural`, `physical`, `solid_color`, or `hdri` with `hdri_pixels`, `hdri_width` and `hdri_height`). `hdri_exposure_ev` and `hdri_rotation_rad` adjust it. When the HDRI contains the sun that a `DirectionalLight` already provides, set `hdri_sun_radius_rad` to that sun's angular radius so the renderer removes the disc from the lighting copy of the HDRI instead of counting the sun twice (with the default `RenderQuality.sun_in_ibl_diffuse = false`). `RenderQuality.ibl_rebuild_budget = .sliced` spreads an environment rebuild over several frames and keeps the old environment until the new one is complete.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/pbr.zig)
- [src/renderer/render_3d/ibl.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/ibl.zig)
- [src/renderer/prism/features/atmosphere.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/prism/features/atmosphere.zig)

# Post-processing

Tune the final image after lighting.

The Prism/PBR pipeline includes HDR-related exposure, tonemapping, screen transport, anti-aliasing and other passes. Desktop bootstrap accepts `rendering.anti_aliasing` (`none`, `fxaa`, `taa`), `resolution_scale` and `allow_fallback`. Default AA is FXAA. TAA has motion vectors and history in the current PBR path; camera cuts and resize invalidate history. Set strict fallback behavior if you need to detect unsupported configurations. Use the visual PBR/Prism examples rather than assume a post-process volume editor exists.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/bootstrap/profiles.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/bootstrap/profiles.zig)
- [src/renderer/prism/features/temporal.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/prism/features/temporal.zig)
- [src/renderer/render_3d/gpu/pbr/renderer.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/gpu/pbr/renderer.zig)

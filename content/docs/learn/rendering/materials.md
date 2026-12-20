# Materials

Control how a surface responds to light.

```zig
const pbr = zengy.renderer.render_3d.pbr;
const material = pbr.StandardMaterial{
    .base_color = .{ 0.35, 0.65, 0.25, 1.0 },
    .metallic = 0.0,
    .roughness = 0.8,
};
```
Register the material through `MaterialRegistry.add`, then attach its handle to the mesh. Metallic and roughness are normalized values; emissive and normal/metallic-roughness/AO texture fields are separate, and `normal_scale` and `ao_strength` scale the normal and occlusion maps (glTF `normalTexture.scale` and `occlusionTexture.strength` import into them). Alpha mode, cutoff, double-sided and unlit flags affect appearance. Use `update` rather than mutating retired handles. Custom WGSL materials (`registerType`, `addTyped`, `ExtendedMaterial`) are described in [Shader & Material Framework](../../renderer/shaders-and-materials.md); a custom material graph is not an existing user-facing editor.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/pbr.zig)
- [examples/visual-pbr/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-pbr/main.zig)

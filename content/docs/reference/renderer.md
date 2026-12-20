# Renderer

**Namespace:** `zengy.renderer`

`render_2d.Sprite` and `Visibility` support sprite extraction. `render_3d.Transform3D`, `MeshRef`, `Render3DService`, `pbr.StandardMaterial`, `MaterialRegistry`, lights and environments provide 3D data. `materials` and `shaders` (aliases of `render_3d.materials` and `render_3d.shaders`) hold the custom material, compute and WESL/WGSL shader contracts: register a material type and its `MaterialDescriptor` (per-pass vertex/fragment stages, including optional shadow, prepass and motion-vector variants) with the renderer's `pbr.MaterialRegistry.registerType`, add instances with `addTyped`, and queue compute work with `Render3DService.dispatchCompute(ComputeDispatchDesc)`, which clones the descriptor and submits it during `.render_extract`. `Render3DService.registerShaderWithImports` tracks WESL imports so editing an imported module recomposes dependent shaders; a failed recomposition keeps the previous revision. See [Shaders and materials](../renderer/shaders-and-materials.md). `prism` controls view settings and extensions, `helios` optional indirect lighting. `gpu` provides device/frame contracts; `wgpu` is desktop-only. Graphics resources require a live device; use compatible frame ownership and handle lifetime. Public namespace access does not mean every internal pass can be replaced.

The glTF scene importer retains node `extras` as owned JSON on `GltfNode.extras_json`, validates the engine `zengy.scene/1` namespace, and can pass parsed metadata plus the source node to an application `NodeMetadataImporter`. Applications own game-specific component mapping. The current typed importer does not create camera or light components from glTF camera/light definitions. glTF point and line primitives are skipped with a warning because the 3D renderer has no point or line pipeline. Morph target displacements are imported, and `spawnGltfScene` seeds `animation.MorphWeights` from the mesh default weights; the PBR backend applies the weights in its vertex shaders. See the [scene authoring workflow](../learn/scene/authoring-workflow.md) for the metadata and import policy.

Attach `render_3d.MeshLod` beside a static `MeshRef` to choose among up to four pre-authored lower-detail meshes by camera distance. Switch distances are expressed in world units, must increase, and use configurable hysteresis. Each level can provide its own culling sphere or use bounds from the glTF asset bridge. Missing streamed LOD assets fall back toward the base mesh, and a mesh with an invalid `MeshLod` keeps its base level instead of failing the frame; skinned and morph-weighted entities keep their original mesh.

The lit PBR pass instances compatible opaque and alpha-masked draws that share a mesh, standard material, pipeline state, layer mask, tint, and motion-history validity. Custom-material draws are instanced too when they share the same material instance, identical shader sources, entry points and uniform bytes, use at most a vertex hook rather than a full vertex shader, and declare no custom bindings, resources or motion-vector shader variants. Blended, skinned, morph-weighted, and screen-transport draws keep their individual path. `FrameProfilerService.submission` reports queued visible objects, recorded lit draw calls, instanced batches and objects, and the reusable instance-buffer capacity.

Run `zig build run-renderer-scale -Dzengy-profile=desktop` for a deterministic 1,024-cube workload. The overlay reports frame rate, visible objects, recorded draw calls, instance batches, and instance-buffer capacity.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/zengy.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/zengy.zig)
- [src/renderer/render_3d/pbr.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/pbr.zig)
- [src/renderer/prism/prism.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/prism/prism.zig)

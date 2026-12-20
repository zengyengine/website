# Meshes

Represent geometry with vertices and indices.

The `render_3d.gltf` module includes a glTF 2.0 and GLB 2.0 scene importer (`loadGltfSceneFromMemory`) and primitive mesh helpers such as `createCubeMesh`. The importer reads GLB, base64 and external buffers, multiple meshes and primitives, PBR materials and textures, the node hierarchy, skins and animations. Use valid buffers and vertex formats; keep CPU data alive until upload is complete. `MeshRef` contains material reference and bounds used during extraction and culling. Triangle strips and fans are expanded to triangle lists. Point and line primitives keep their `PrimitiveTopology`, but `spawnGltfScene` skips them with a warning because the 3D renderer has no point or line pipeline. Do not assume every glTF extension or an arbitrary importer is supported. GPU upload and destruction need the correct device context.

Morph targets: the importer reads the `POSITION` and `NORMAL` displacements of up to 64 targets per primitive (further targets are dropped with a warning) and grows the primitive bounds by the largest displacement of each target, so culling stays conservative for weights in `[-1, 1]`. `spawnGltfScene` gives a mesh node with morph targets an `animation.MorphWeights` seeded from the mesh default `weights`, and binds the primitive entities of multi-primitive meshes to it with `MorphWeightsBinding`. For meshes the glTF asset bridge uploaded with their targets, the PBR renderer applies the weighted displacements in its vertex shaders before skinning, in lit, shadow and depth-prepass draws, and includes them in motion vectors. Custom-material draws are not morphed, and morphed draws do not use `MeshLod`.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/renderer/render_3d/gltf.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/gltf.zig)
- [src/renderer/render_3d/gpu/gpu_3d.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/render_3d/gpu/gpu_3d.zig)

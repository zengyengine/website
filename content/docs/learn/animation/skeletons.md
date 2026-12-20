# Skeletons

Represent a parent-before-child hierarchy of bones.

Initialize `Skeleton` with `Bone` records, each containing an optional parent and bind-local transform. Use `bindPose` to fill local transforms and `computeGlobalPose` to compute affine transforms. Allocate output slices for all bones. The affine result preserves shear under nonuniform scaled hierarchies. This does not upload skinning matrices or create a skinned mesh: glTF skins spawned by `render_3d.spawnGltfScene` use the `zengy.scene.graph.skin` components (`SkinnedMesh`, `JointMatrices`, `SkinBinding`), and the skeletal `animation` module animates their joint entities (see the [Readme](README.md)). The 3D renderer culls a skinned mesh with bounds widened by its joint matrices, so a mesh moved into view by its joints stays drawn.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/animation.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/animation.zig)

# Shader & Material Framework (`zengy.renderer.shaders` & `zengy.renderer.materials`)

`zengy` provides a headless-safe **WESL/WGSL shader composition system** and an **extensible 3D material registry** built on top of `AssetService` and the `wgpu` PBR renderer.

## Public APIs

- **`zengy.renderer.shaders`** (`src/renderer/render_3d/shaders.zig`):
  - `ShaderAsset` & `ShaderHandle` (`TypedAssetHandle(ShaderAsset)`)
  - `ShaderAssetLoader` — automatically registered for `.wesl` and `.wgsl` extensions when `render_3d` starts with an `AssetService`
  - `ShaderLibrary` & `composeWithFeatures(...)` — CPU-only modular WESL linker supporting `import zengy::...;`, `@if(...)` feature flags, cycle detection (`error.ShaderImportCycle`), and `LineMapping` for diagnostics
  - `builtin.registerBuiltinModules(&lib)` — registers the built-in `zengy::core::*`, `zengy::math::*`, `zengy::mesh::*`, `zengy::pbr::*`, `zengy::prepass::*`, and `zengy::postprocess::*` WESL modules
- **`zengy.renderer.materials`** (`src/renderer/render_3d/materials.zig`):
  - `MaterialDescriptor`, `MaterialBindings`, `MaterialPipelineState`, `UniformLayoutDesc`
  - `ExtendedMaterial(StandardMaterial, Extension)`
  - `MaterialRegistry`, a generic typed store with `registerType`, `unregisterType`, `add`, `get`, `update`, and `remove`
  - `ComputeShaderDesc`, `ComputePipelineDesc`, and `ComputeDispatchDesc` for compute work queued with `Render3DService.dispatchCompute`
- **`zengy.renderer.render_3d.pbr.MaterialRegistry`** — the renderer's registry, which wraps the generic one and stores custom material instances next to `StandardMaterial` with `registerType`, `unregisterType`, `addTyped`, `getTyped`, `updateTyped`, `updateShaderSources`, and `remove`
- **`zengy.renderer.render_3d.material_layout`** — `generateReflected(...)` derives a uniform layout and texture bindings from a material struct's fields; pass the result to the generic `MaterialRegistry.registerReflected`

## GPU Binding Conventions

Custom materials bind their uniform buffer at **`@group(0) @binding(3)`** (dynamic offset, 256-byte aligned per draw, zero-initialized before upload). Standard PBR vertex/frame/fragment uniforms remain at `@group(1)`, `@group(2)`, and `@group(3)`.

- **Pipeline caching**: Pipelines are cached per material type and pass variant (shader sources and entry points, bindings, pipeline state, double-sided and blend fallbacks, depth reuse, skinning, motion vectors, and instancing). Updating instance uniforms via `updateTyped()` updates GPU buffers without recompiling pipelines.
- **Error fallback**: If a custom shader fails to compile on the GPU, `wgpu` falls back to a visible magenta/black 3D checkerboard pipeline.

## Example

Run the interactive showcase with:

```sh
zig build run-visual-custom-material -Dzengy-profile=desktop
```

Controls: `W`/`A`/`S`/`D` move, `Q`/`E` height, arrow keys look, `P` pause, `[`/`]` effect speed, `R` live WESL hot-reload (alternating between live GPU shader update and cycle-rejection diagnostic), `Esc` quit.

For materials whose bindings are generated from struct reflection, run:

```sh
zig build run-visual-render-extension -Dzengy-profile=desktop
```

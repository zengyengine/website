# SDK and profiles

**Namespace:** `@import("zengy")`

Public build modules: `zengy`, `engine`, `window`, `graphics`, `ui_core`, `scene`, `physics`, `animation`, `scripting_host`, `dev_tools`, `picking`, `log`, `zengy_testing`. Prefer the integrated facade. The ECS `animation` build module is not re-exported by it: `zengy.animation` is the core CPU animation module (see [Animation](animation.md)). Headless is the default build profile; desktop must be selected at build time and runtime. Desktop-only namespaces include `platform.sdl3`, `renderer.wgpu` and audio providers. Headless `zengy.audio` is the contract, whereas desktop uses `zengy.audio.core`. The SDK does not expose every internal example module. Bootstrap config selects profile, renderer UI/Helios/editor tools and rendering options. See source for exact public namespace mappings.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/zengy.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/zengy.zig)
- [src/zengy_headless.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/zengy_headless.zig)
- [src/bootstrap/profiles.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/bootstrap/profiles.zig)
- [build/modules.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/modules.zig)

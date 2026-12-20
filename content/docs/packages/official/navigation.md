# Navigation package

Navigation is an optional package maintained at [zengyengine/navigation](https://github.com/zengyengine/navigation). It depends on Character. Declare both compatible source dependencies in the game project.

Navigation 0.2.0 targets SDK 0.4.x and Character 0.2.x; 0.1.0 targets SDK 0.3.x. Its Zig module is `navigation_recast`, built on a vendored zrecast (RecastNavigation 1.6.0) and linked with libc and libc++.

The project's build should use a single SDK dependency for both package factories, create the Character module first and pass it to Navigation's `createZengyModule` in `selected` under the name `"character"` (the factory panics without it), and explicitly register `character.module()` and `navigation_recast.module()`. The navigation module requires `engine.character.controller/1`; the SDK `ModuleRegistry` resolves runtime capabilities and lifecycle order. The package's `zig build test` runs its tests and `zig build run-village` runs its headless example.

Read the package README and tests for supported bake settings, coordinate rules, capabilities, and platform constraints.

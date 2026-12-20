# Using packages

Declare each dependency in the game's `build.zig.zon` using Zig's package manager. Use an immutable URL and hash for published projects, or a local path while developing against a checkout. The game chooses package versions and owns their composition.

A static package commonly exposes a `createZengyModule` build factory in its `build.zig`. The SDK's composition contract uses this signature:

```zig
pub fn createZengyModule(
    b: *std.Build,
    package: *std.Build.Dependency,
    sdk: *std.Build.Dependency,
    target: std.Build.ResolvedTarget,
    optimize: std.builtin.OptimizeMode,
    selected: *const std.StringHashMapUnmanaged(*std.Build.Module),
) *std.Build.Module
```

Call it from the project's `build.zig` with `@import("<dependency name>").createZengyModule(...)`, passing the one SDK dependency selected for the game (for example `b.dependency("zengy", .{ .target = target, .optimize = optimize, .@"sdk-only" = true, .@"zengy-profile" = "headless" })`). When a package needs another package's module, create that module first and put it in `selected` under the name the dependent package documents; Navigation, for example, reads `"character"`. The official packages accept a `source-only` dependency option that exposes their sources without resolving the SDK revision they pin for standalone tests. Then add the resulting module to the game's import table and register the package's runtime module through the SDK. Follow the package's own README for its lifecycle contract.

Zig Build handles source dependencies. The SDK `ModuleRegistry` handles runtime capability requirements, dependency ordering, startup, and teardown. A Zig dependency does not automatically activate a runtime module. Registration order alone should not replace declared capability requirements.

Native shared-library packages use the public C ABI and `PluginHost`. The project is responsible for building or obtaining trusted libraries, declaring their paths, and including them with the game distribution. Loading a library grants it native code execution in the game process; use packages you trust.

Scripting languages and UI frontends are optional providers. Their setup and language-specific tools belong to each provider. No provider is required by the SDK.

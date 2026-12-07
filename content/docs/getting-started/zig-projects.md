# Develop with the Zig SDK

Use Zig when you need access to the integrated engine APIs. The managed CLI generates a project-selected runtime without choosing a scripting language; it does not yet scaffold or run arbitrary Zig applications. You can use a compatible Zig dependency and your application's build script without compiling a separate copy of the engine manually.

In a new Zig application, use `zig init` and add a pinned Zengy dependency through Zig's package manager. For local SDK development, set a `.path` dependency named `zengy` in `build.zig.zon`. For a released SDK, use its exact documented Git ref/hash (`zig fetch --save=zengy <compatible-url>`). Do not use a floating main branch for a reproducible build. In the generated `build.zig`, obtain the dependency and attach its public module to your executable's root module (fragment; adapt to your generated build):

```zig
const zengy_dep = b.dependency("zengy", .{ .target = target, .optimize = optimize, .@"sdk-only" = true });
exe.root_module.addImport("zengy", zengy_dep.module("zengy"));
```

For a headless program, put this in `src/main.zig`:

```zig
const std = @import("std");
const zengy = @import("zengy");

pub fn main() !void {
    var app = zengy.App.init(std.heap.page_allocator, .{ .max_frames = 10 });
    defer app.deinit();
    try zengy.bootstrap.registerModules(&app, .{ .profile = .headless });
    try app.run();
}
```

Use your project's build/run targets. The desktop profile requires the dependency to be built for desktop and native dependencies to be provisioned; see source setup if you are experimenting with the current checkout. Do not treat example-only imports such as `gpu_3d` or `state` as stable external module names. Managed templates already generate runtime wiring, but arbitrary Zig gameplay executables still require an explicit project build.

## See also

- [Sdk](../reference/sdk.md)
- [Development Setup](../contributing/development-setup.md)

## Source reference

- [src/zengy.zig](https://github.com/zengyengine/zengy/blob/main/src/zengy.zig)
- [src/zengy_headless.zig](https://github.com/zengyengine/zengy/blob/main/src/zengy_headless.zig)
- [build/modules.zig](https://github.com/zengyengine/zengy/blob/main/build/modules.zig)
- [build.zig.zon](https://github.com/zengyengine/zengy/blob/main/build.zig.zon)

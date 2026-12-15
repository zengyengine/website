# Install Zig and add Zengy

Zengy 0.4 is consumed as a Zig dependency. Install the Zig version required by the SDK release you select; check its `build.zig.zon` and release notes for compatibility. Install Zig from [ziglang.org](https://ziglang.org/download/) and verify it is on your `PATH`:

```sh
zig version
```

Create a project using `zig init` or the [starter template](first-game.md). During local engine development, use a path dependency in `build.zig.zon`:

```zig
.dependencies = .{
    .zengy = .{ .path = "../zengy" },
},
```

For a published release, let Zig add and fingerprint an immutable source archive:

```sh
zig fetch --save https://github.com/zengyengine/zengy/archive/refs/tags/v0.4.0.tar.gz
```

Use this command only after that release tag is published. The generated dependency entry and fingerprint belong in the game's `build.zig.zon`. Do not pin a floating branch for a reproducible game build.

The game build obtains the dependency and imports the public module:

```zig
const sdk = b.dependency("zengy", .{
    .target = target,
    .optimize = optimize,
    .@"sdk-only" = true,
    .@"zengy-profile" = "headless",
});

const game_module = b.createModule(.{
    .root_source_file = b.path("src/main.zig"),
    .target = target,
    .optimize = optimize,
});
game_module.addImport("zengy", sdk.module("zengy"));
```

A headless project needs no graphics device or official package. Desktop builds require the optional providers and native prerequisites documented by the selected release. See [First game](first-game.md) and [Troubleshooting](troubleshooting.md).

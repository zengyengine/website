# Install Zig and add Zengy

Zengy 0.4 is consumed as a Zig dependency. Install the Zig version required by the SDK release you select; check its `build.zig.zon` and release notes for compatibility. The 0.4 SDK requires Zig 0.17.1 (`minimum_zig_version` in its `build.zig.zon`). Install Zig from [ziglang.org](https://ziglang.org/download/) and verify it is on your `PATH`:

```sh
zig version
```

Create a project using `zig init` or the [starter template](first-game.md). During local engine development, use a path dependency in `build.zig.zon`:

```zig
.dependencies = .{
    .zengy = .{ .path = "../zengy" },
},
```

For a shared or published game, let Zig add and hash an immutable source archive. No `v0.4.0` tag is published yet (the latest release tag is `v0.3.0`), so until it is, pin a specific commit of the `release/0.4` branch, as the starter template does:

```sh
zig fetch --save=zengy https://github.com/zengyengine/zengy/archive/<commit>.tar.gz
```

Once the 0.4.0 release is tagged, use its archive instead (`https://github.com/zengyengine/zengy/archive/refs/tags/v0.4.0.tar.gz`). The generated dependency entry and hash belong in the game's `build.zig.zon`. Do not pin a floating branch for a reproducible game build.

The game build obtains the dependency and imports the public module. A headless project looks like this:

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

A headless project needs no graphics device or official package. A desktop project selects `.@"zengy-profile" = "desktop"` and imports the provider modules it uses; the [starter template](first-game.md) does this for SDL3. Desktop builds need SDL3:

- **Windows x64:** the SDK fetches its pinned SDL3 DLL; the starter installs `SDL3.dll` beside the executable.
- **macOS:** `brew install sdl3 pkg-config`.
- **Linux:** SDL3 development files discoverable through `pkg-config sdl3`.

The wgpu graphics provider used for 3D rendering also links the pinned wgpu-native v27.0.4.1 SDK. Install it with the engine's `tools/wgpu/install_wgpu.py --output .deps/wgpu-native`, or pass an absolute path to another copy through the SDK's `wgpu-root` build option (default `.deps/wgpu-native`). Headless builds never need it. See [First game](first-game.md) and [Troubleshooting](troubleshooting.md).

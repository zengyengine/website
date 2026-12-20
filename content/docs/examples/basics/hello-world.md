# Hello world

Start from the [Zig game template](../../getting-started/first-game.md) or create a Zig project with `zig init`. Add the Zengy SDK dependency in `build.zig.zon`, import its public module from `build.zig`, and write your game entry point in `src/main.zig`.

Run the starter, a small SDL3 desktop game, with:

```sh
zig build run
```

`zig build run -Dsmoke=true` presents one frame and exits. The starter needs SDL3 for your platform (see [Installation](../../getting-started/installation.md)). For a project with no window, select the `headless` SDK profile. For 3D rendering and other desktop demos, see the engine repository's `run-visual-*` build steps, such as `zig build run-visual-3d -Dzengy-profile=desktop` from an engine checkout with the wgpu-native SDK installed.

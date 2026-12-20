# Build your first game

Start with the [`template-zig` starter](https://github.com/zengyengine/zengy/tree/release/0.4/template-zig), or create a normal Zig project with `zig init`. The starter is a small resizable SDL3 desktop game: a grid, an ECS player moved with WASD, the arrow keys or the left stick, an inventory overlay, spatial audio and save/restore. It defines `run`, `test` and `dist` steps.

Install Zig 0.17.1 and the SDL3 prerequisites for your platform (see [Installation](installation.md)), then copy the template into your game directory. For a shared or published game, use `zig fetch --save=zengy` with an immutable archive URL for the chosen Zengy revision and commit the resulting `build.zig.zon` entry. For local development, point the `zengy` dependency in `build.zig.zon` at a relative path to an engine checkout.

Run the starter:

```sh
zig build test
zig build run
```

`zig build run -Dsmoke=true` presents one frame and exits, which is useful in CI. `zig build dist` stages the game under `zig-out/`; the Windows build includes `SDL3.dll`, while Linux and macOS builds use the system SDL3 runtime.

The game's `build.zig` selects the SDK profile (`desktop` in the starter) and exposes the SDK's `engine` module and the SDL3 window, input, audio and persistence modules it uses to the game code. The game owns its module registration, package dependencies, and build steps. The starter needs no official package or scripting VM; its `test` step runs the game logic and distribution helper tests without opening a window. For a project with no window or GPU, select the `headless` profile as shown in [Installation](installation.md).

To add 3D rendering or scripting, declare the corresponding provider package in the game's `build.zig.zon`, then explicitly wire it into the project build and runtime. Follow the provider's own compatibility and platform instructions. See [Using packages](../packages/using-packages.md).

## See also

- [Project structure](project-structure.md)
- [Development workflow](development-workflow.md)
- [Migrate from 0.3](../migration/0.3-to-0.4.md)

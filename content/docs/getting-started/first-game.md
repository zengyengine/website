# Build your first game

Start with the [`template-zig` starter](https://github.com/zengyengine/zengy/tree/release/0.4/template-zig), or create a normal Zig project with `zig init`. The starter runs a deterministic headless simulation and defines `run` and `test` steps.

For local development, point the `zengy` dependency in `build.zig.zon` at a checkout of the engine. For a published game, use `zig fetch --save` with the immutable archive URL for the chosen Zengy release and commit the resulting manifest and fingerprint.

Run the starter:

```sh
zig build run
zig build test
```

The game's `build.zig` selects the SDK profile and exposes its public module to the game code. The game owns its module registration, package dependencies, and build steps. The headless starter needs no GPU, window, official package, or scripting VM.

To add desktop rendering or scripting, declare the corresponding provider package in the game's `build.zig.zon`, then explicitly wire it into the project build and runtime. Follow the provider's own compatibility and platform instructions. See [Using packages](../packages/using-packages.md).

## See also

- [Project structure](project-structure.md)
- [Development workflow](development-workflow.md)
- [Migrate from 0.3](../migration/0.3-to-0.4.md)

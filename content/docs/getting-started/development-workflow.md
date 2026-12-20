# Development workflow

Use the Zig Build steps defined by your project:

```sh
zig build
zig build run
zig build test
```

The [starter](first-game.md) provides a desktop `run` (SDL3), a `test` step for game logic and its distribution helper, and a `dist` step that stages the game in `zig-out/`; `zig build run -Dsmoke=true` presents one frame and exits. A project may add headless, asset processing, benchmark, and other steps as needed. Zig resolves the dependencies declared in `build.zig.zon`; package source and runtime composition remain explicit in the game.

Keep the dependency manifest and fingerprint under version control. Use immutable release or commit archives for published game dependencies and local path dependencies while developing against a nearby engine checkout. Select providers deliberately and check their platform prerequisites.

Use a headless build for deterministic systems and lifecycle tests. Add desktop or GPU tests only for behavior that requires those providers. For the old managed CLI workflow, consult the [0.3 archive](../0.3/cli/README.md).

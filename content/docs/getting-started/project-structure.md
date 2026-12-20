# Project structure

A Zengy game is an ordinary Zig project. The project owns gameplay, dependencies, composition, assets, tests, and distribution. The [starter template](first-game.md) is laid out like this:

```text
my-game/
├── assets/
├── build/
│   └── distribution.zig
├── licenses/
├── src/
│   ├── main.zig
│   └── game.zig
├── LICENSE
├── build.zig
└── build.zig.zon
```

`build.zig.zon` records Zig dependencies and package metadata. `build.zig` selects the Zengy SDK/profile, imports the SDK module, builds the game, and defines steps such as `run`, `test`, or `dist`. Application source registers gameplay modules and any explicitly selected providers with the SDK.

There is no required Zengy project manifest, separate lockfile, package cache, or generated composition directory. Zig's package manager resolves declared dependencies. A project may organize source and build helpers however it prefers. In the starter, `src/main.zig` owns the entry point and module registration, `src/game.zig` holds game logic covered by `zig build test`, and `build/distribution.zig` adds the license files, `assets/` and `licenses/` to the install step used by `zig build dist`.

Use a headless profile for simulation and tests that do not need a window or GPU. Desktop providers and native dependencies are optional and should be selected in the project's build.

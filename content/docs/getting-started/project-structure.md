# Project structure

A Zengy game is an ordinary Zig project. The project owns gameplay, dependencies, composition, assets, tests, and distribution:

```text
my-game/
├── assets/
├── src/
│   ├── main.zig
│   └── gameplay/
├── tests/
├── build.zig
└── build.zig.zon
```

`build.zig.zon` records Zig dependencies and package metadata. `build.zig` selects the Zengy SDK/profile, imports the SDK module, builds the game, and defines steps such as `run`, `test`, or `dist`. Application source registers gameplay modules and any explicitly selected providers with the SDK.

There is no required Zengy project manifest, separate lockfile, package cache, or generated composition directory. Zig's package manager resolves declared dependencies. A project may organize source and build helpers however it prefers.

Use a headless profile for simulation and tests that do not need a window or GPU. Desktop providers and native dependencies are optional and should be selected in the project's build.

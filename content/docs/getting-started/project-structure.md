# Project structure

A managed project has a generated Zig build and a game manifest. After packages are added, the important files include:

```text
my-game/
├── game.toml
├── build.zig
├── build.zig.zon
├── zengy.lock.json
├── .zengy-project
├── .gitignore
├── src/
└── .zengy/
    └── generated/
        ├── packages.zig
        └── composition.zig
```

The lockfile records exact package sources and dependencies. Commit it, the game manifest, project marker and build files. The generated composition and caches can be restored by `zengy install`. The scaffold does not select a scripting language. Create scripts and assets as needed after selecting the appropriate providers.

Use `-T zeng` for headless and `-T edge` for desktop. A managed project's build compiles the runtime, not an arbitrary user-owned Zig executable. Do not edit generated composition manually. Run the game from the project root so relative paths resolve correctly.

## See also

- [Project Configuration](../cli/project-configuration.md)
- [Development Workflow](development-workflow.md)

## Source reference

- [tools/cli/project.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/project.zig)
- [tools/cli/install.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)

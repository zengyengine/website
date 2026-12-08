# Development workflow

1. Create a project once, using a new directory.
2. Edit its gameplay files in your code editor.
3. Run `zengy run` from the project root. Stop and rerun after changes.
4. When needed, add a compatible package. Read its setup instructions before running third-party build code.
5. Run `zengy run --headless --ticks 60` for a basic script-runtime smoke check. For Zig gameplay, write unit tests and use the SDK test workflow.

The current CLI does not build a custom Zig game, export a standalone game, run arbitrary project tests or manage every package type through one command. A standalone Zig app has its own build file and run target. That advanced workflow is described separately, so ordinary script users do not need to build the engine itself.

Commit game source, manifest, build files, project marker and zengy.lock.json. Managed add records exact sources in the lock and regenerates composition. Teammates restore with zengy install. Explicit unmanaged plugin selections in game.toml are separate.

## See also

- [Readme](../cli/README.md)
- [Using Packages](../packages/using-packages.md)
- [Zig Projects](zig-projects.md)

## Source reference

- [tools/cli/main.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/main.zig)
- [tools/cli/install.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)

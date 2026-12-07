# zengy run

```sh
zengy run
zengy run --headless --ticks 120
zengy run --headless --ticks 120 --parallel
```
Launches `zengy-runtime` next to the CLI, falling back to PATH. Arguments are forwarded. The runtime reads `game.toml` in the current directory. `--headless` disables the desktop loop, `--ticks` bounds headless ticks (default 60), `--parallel` enables parallel scheduling. `mode = "headless"` also requests the headless path. A nonzero child exit is reported as a runtime failure. This is not a launcher for arbitrary Zig source files.

## Run a project-owned runtime

The independent SDK candidate also supports the following explicit opt-in for an existing Zig project:

```sh
zengy run --project-runtime --ticks 120
```

Place `--project-runtime` immediately after `run`. The CLI invokes `zig build runtime -Doptimize=ReleaseSafe`, then launches the installed `zig-out/bin/zengy-runtime` executable with the remaining arguments. The project must provide a `runtime` build step and declare the SDK and selected static providers in its build manifest. This does not install providers automatically. The candidate composer can generate registration from explicit local package manifests (see [compose](compose.md)).

See the [independent runtime fixture](https://github.com/zengyengine/zengy/tree/refac/optional-official-packages/tests/integration/project-runtime) for an example using a nonofficial scripting provider. The candidate is not yet published on the engine's main branch.

## See also

- [Readme](README.md)

## Source reference

- [tools/cli/project.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/project.zig)
- [apps/runtime/src/main.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/main.zig)

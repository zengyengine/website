# zengy run

```sh
zengy run
zengy run --headless --ticks 120
zengy run --headless --ticks 120 --parallel
```
Launches `zengy-runtime` next to the CLI, falling back to PATH. Arguments are forwarded. The runtime reads `game.toml` in the current directory. `--headless` disables the desktop loop, `--ticks` bounds headless ticks (default 60), `--parallel` enables parallel scheduling. `mode = "headless"` also requests the headless path. A nonzero child exit is reported as a runtime failure. This is not a launcher for arbitrary Zig source files.

## See also

- [Readme](README.md)

## Source reference

- [tools/cli/project.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/project.zig)
- [apps/runtime/src/main.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/main.zig)

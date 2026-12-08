# Your first game

Create a managed desktop project using a matching Zengy distribution:

```sh
zengy new my-game -T edge
cd my-game
zengy run
```

The project starts without a scripting provider or game logic. The default template (`-T zeng`) is headless. The CLI generates and maintains the runtime composition.

Once the corresponding package release is available in the public registry, select Python explicitly:

```sh
zengy add scripting-python
```

Create the directory `scripts/` and a file `scripts/main.py`:

```python
def start():
    print("Game started")

def update(dt):
    pass
```

Configure the game manifest:

```toml
[game]
title = "My Game"
width = 1280
height = 720
mode = "2d"
entry_script = "scripts/main.py"
script_language = "python"
plugins = []
```

Run the project again with `zengy run`. This starter demonstrates script lifecycle, not a complete game. The Python provider supports a subset of Python and SDK APIs; use the Zig SDK for broader access.

To exercise startup and updates without a window:

```sh
zengy run --headless --ticks 60
```

Headless execution is not a visual test. Keep the lockfile and project configuration in version control; use `zengy install` to restore dependencies.

## See also

- [Project Structure](project-structure.md)
- [Zig Projects](zig-projects.md)
- [Readme](../learn/scripting/python/README.md)

## Source reference

- [tools/cli/project.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/project.zig)
- [apps/runtime/src/main.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/main.zig)
- [apps/runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/runtime_shared.zig)

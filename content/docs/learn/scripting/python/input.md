# Python input

```python
from zengy import Key
import zengy

if zengy.input.is_key_down(Key.SPACE):
    zengy.log("Space held")
```

`Key.A` through `Key.Z`, arrow keys and other supported constants are in `Key.pyi`. The input module provides mouse coordinates, held mouse state and click transition. It reads the host's `ScriptInputState`, which the game fills each frame (the optional `zengy-runtime` does this on desktop); a headless test is not a physical device test. No arbitrary gamepad or physics API is promised.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

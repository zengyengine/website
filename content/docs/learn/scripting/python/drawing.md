# Python drawing

```python
import zengy

def update(dt):
    zengy.draw_rect(20, 20, 80, 40, 0.2, 0.8, 0.4, 1.0)
```

The scripting host module provides the `ScriptDrawQueue` resource; the game turns its rectangles into draw commands. The optional `zengy-runtime` and the `visual-python` example clear it each frame before calling the script and then render its rectangles. Positions and sizes are screen-space values. RGBA channels are normalized. `clear_draw_queue()` clears queued rectangles. Scripts reach only these hand-bound functions and namespaces registered in the scripting API registry; no official package registers mesh, material or physics functions.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

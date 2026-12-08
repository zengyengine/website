# First Python script

The current CLI produces `scripts/main.py`. Replace it with:

```python
import zengy

def start():
    zengy.log("Hello from Zengy")

def update(dt):
    zengy.draw_rect(100, 100, 64, 64, 0.25, 0.75, 1.0, 1.0)
```

Run `zengy run`. Use `zengy run --headless --ticks 5` to check hooks without a window. A future generic template will require adding the script and configuration yourself according to the provider documentation.

## See also

- [Readme](README.md)

## Source reference

- [packages/scripting/python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [packages/scripting/python/typings/zengy/__init__.pyi](https://github.com/zengyengine/scripting-python/blob/main/typings/zengy/__init__.pyi)
- [apps/runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/runtime_shared.zig)

# Python API reference

| Function | Purpose |
| --- | --- |
| `log(msg, level="info")` | Log debug/info/warn/error. |
| `spawn_entity() -> int` | Create entity handle. |
| `is_alive(entity) -> bool` | Validate handle. |
| `post_event(name, payload="", entity=0)` | Queue event. |
| `draw_rect(x,y,w,h,r=1,g=1,b=1,a=1)` | Queue rectangle. |
| `clear_draw_queue()` | Clear draw commands. |
| `input.is_key_down(key)` | Held key. |
| `input.mouse_x()` / `mouse_y()` | Pointer position. |
| `input.is_mouse_down()` / `was_mouse_clicked()` | Mouse state/transition. |
| `Key.A`…`Key.Z`, `Key.NUM_0`…`Key.NUM_9`, `Key.SPACE`, arrows, modifiers | SDL scancode constants. |

## Registry namespaces

Every namespace registered in the SDK [scripting API registry](../api.md) is generated as `zengy.<namespace>` (dots become underscores), including the built-in `zengy.engine`. Functions keep their names (methods become `<Receiver>_<name>`, properties `get_<Receiver>_<name>` and `set_<Receiver>_<name>`), enums become classes of integer constants, a granted component becomes a class used as `Stamina(entity).has()`, `.get(field)` and `.set(field, value)`, and each event `<name>` gets `on_<name>(callback)`, which returns a subscription handle. Vectors map to tuples of floats, entities and enum members to `int`, records to `dict`, and optional values to `None` or the value. Registry errors raise Python exceptions that name the function. A namespace registered after the runtime starts appears the next time a script is loaded; a revoked function raises instead of crashing.

The generated stubs are the authoritative editor surface. PocketPy is compiled with OS facilities disabled; it is not general CPython package compatibility or a security sandbox for arbitrary untrusted native code. Up to 15 concurrent Python VM slots; unloading a script does not remove its PocketPy module until VM destruction.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

# Python events

```python
import zengy
zengy.post_event("game.score", "10")
```

The bridge queues an event through the host command buffer. Pass a string payload and optionally a valid entity handle. This API posts events; it does not expose a general Python event subscription API in the current stubs. UI uses the separate `on_ui_action` hook.

## See also

- [Readme](README.md)

## Source reference

- [packages/scripting/python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [packages/scripting/python/typings/zengy/__init__.pyi](https://github.com/zengyengine/scripting-python/blob/main/typings/zengy/__init__.pyi)
- [apps/runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/main/apps/runtime/src/runtime_shared.zig)

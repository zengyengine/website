# Python events

```python
import zengy
zengy.post_event("game.score", "10")
```

The bridge queues an event through the host command buffer. Pass a string payload and optionally a valid entity handle. Events that a package registers in the scripting API registry can be observed with the generated `on_<name>(callback)` function, for example `zengy.stamina.on_spent(callback)`; the callback receives the decoded payload (a `dict` for record payloads). Subscriptions are revoked when the script is unloaded or reloaded. Arbitrary bus event names cannot be subscribed from Python. The optional `zengy-runtime` forwards UI actions to the separate `on_ui_action` hook.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

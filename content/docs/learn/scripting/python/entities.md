# Python entities

```python
import zengy
entity = zengy.spawn_entity()
if zengy.is_alive(entity):
    zengy.log("Entity exists")
```

An integer handle is not a Python object with arbitrary component properties. This provider does not expose the full Zig ECS component/query API. Components that a package grants through the scripting API registry are reachable through the generated class, for example `zengy.stamina.Stamina(entity).get("current")`, or generically with `zengy.engine.get_field(entity, "stamina.Stamina", "current")`; reads return copies and writes are validated. Do not assume a spawned entity is visible or physical. Use the public Zig SDK or extend a provider for richer gameplay access.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

# Generated Python modules

> SDK 0.4 development line. Not part of the published v0.3.0 release.

The PocketPy provider generates one importable module per registered API namespace. A package registering namespace `stamina` makes this work without any Python-specific code in the package:

```python
import zengy
from zengy import stamina

actor = stamina.spawn_actor(10.0)
c = stamina.Stamina(actor)          # component proxy
c.set("max", 12.0)
stamina.drain(actor, 2.0, stamina.Exertion.walk)
stamina.on_depleted(lambda ev: print(ev["overshoot"]))
```

Dots in a namespace become underscores (`game.combat` is `zengy.game_combat`). The built-in `engine` namespace is generated the same way as package namespaces.

## Mapping

| Descriptor | Python |
| --- | --- |
| `int`, `float`, `bool`, `str`, `None` | the same builtins (an `int` is accepted where a `float` is expected) |
| `vec2`, `vec3`, `vec4` | tuples of floats |
| `entity` | `int` (the raw handle; do not do arithmetic on it) |
| enumeration | a class of integer constants |
| record | `dict` with the field names |
| list / optional | `list` / value or `None` |
| component | proxy class with `has()`, `get(field)`, `set(field, value)` |
| event | `on_<name>(callback)` returning a subscription id; `_unsubscribe` is internal |

Errors are Python exceptions whose message starts with the structured code, for example `[stale_entity] ...`. Argument and type errors raise `TypeError` or `ValueError`; engine-side failures raise `RuntimeError`.

## Editor stubs

`zengy script typings` writes a deterministic `.pyi` file per namespace to `typings/zengy/`, derived from the same descriptors the bridge validates against, plus static stubs for the hand-bound natives (`zengy.log`, `zengy.input`, `zengy.Key`). Regenerate after adding a method to a package; no change to the SDK or the provider is needed.

## Script state across reload

A script may define `export_state()` returning a string, and `import_state(schema, data)`. On reload the host checks that the schema matches before importing; a mismatch fails the reload and keeps the old module. Arbitrary VM objects are never carried over.

## Unsupported

PocketPy implements a Python subset, so these are **not** available or not equivalent to CPython:

- pip modules, `import` of CPython standard-library modules beyond what PocketPy bundles, C extensions, and `ctypes`;
- threads: scripts run on the main thread and may not call functions declared for another thread;
- exposing native methods or reflected components automatically: only registered descriptors exist;
- passing Python objects (classes, closures) across the boundary: values are copied as the types above;
- nested values deeper than 4 levels, lists above 1024 items and strings above 4096 bytes;
- Lua and JavaScript equivalents (separate providers, not implemented).

## Performance and trust

See [Generic scripting API](../api.md): the same per-call costs, limits and trust boundaries apply. Python scripts are game code, not a sandbox, and their CPU and memory use is not limited by the registry.

## See also

- [Generic scripting API](../api.md)
- [zengy script typings](../../../cli/script.md)
- [Python runtime](../../../packages/official/scripting-python.md)

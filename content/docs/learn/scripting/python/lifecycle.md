# Script lifecycle

The host decides which functions run: `ScriptingHost.invokeScript(handle, name, arg)` calls a module-level function with `arg` as one `str`, and a function without parameters is accepted when `arg` is empty. The optional `zengy-runtime` calls `start()`, `update(dt)`, `fixed_update(dt)`, `destroy()` and `on_ui_action(payload)`; `dt` arrives as a string, so convert it with `float(dt)` before arithmetic. Its tracker skips a missing hook after the first lookup and logs a repeating error once, then every 600 repeats. Do not assume script errors abort the game. Avoid heavy work on every update.

For hot reload with carried state (a reload whose `ReloadOptions.state_schema` is set), define `export_state()` returning a `str` (or `None`) in the old module and `import_state(schema, data)` in the new one. Raising in `import_state` rejects the reload and keeps the old module live.

## See also

- [Readme](README.md)

## Source reference

- [scripting-python/src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)
- [scripting-python/src/stubs/core.pyi](https://github.com/zengyengine/scripting-python/blob/main/src/stubs/core.pyi)
- [examples/runtimes/zengy-runtime/src/runtime_shared.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/runtime_shared.zig)

# Scripting host

**Namespace:** `zengy.scripting.host`

`ScriptingHost.registerRuntime(descriptor,vtable)`, `loadScript`, `invokeScript`, `unloadScript`, `reloadScript`, `requestReload`/`applyPendingReloads`, `destroyRuntime`, `findRuntimeByLanguage`. Unloading or reloading a script revokes the event subscriptions and pending API calls owned by that script. `ScriptEngineBridge` mediates supported entity/event/log operations. Runtime providers define concrete script bindings; Host operations must respect runtime ownership. The SDK ships no language runtime of its own; external runtimes such as the [Python package](../packages/official/scripting-python.md) are registered explicitly by the application.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/scripting/scripting_host.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/scripting/scripting_host.zig)
- [scripting-python: src/scripting_python.zig](https://github.com/zengyengine/scripting-python/blob/main/src/scripting_python.zig)

# Generic scripting API

> SDK 0.4 development line. Not part of the published v0.3.0 release.

Scripting languages do not bind engine features one by one. A package that wants scripts to use a capability registers language-neutral **descriptors** with the SDK's `engine.script.api/1` registry. Every scripting provider reads that registry and exposes the same capability in its own language. Adding a function, enum, component, query or event to a package never requires a change to the SDK bridge or to a provider.

## What a package registers

| Descriptor | Meaning |
| --- | --- |
| Function | Name, typed parameters, typed result, `read` or `write` access, thread affinity, optional required capability. Roles: plain function, method, property getter or setter. |
| Enumeration | Named integer members. |
| Record | Named, typed fields (used for event payloads and results). |
| Component | A reflected component that scripts may read and write by field. |
| Event | Name plus a typed payload and a decoder from the engine event payload. |

Types are `nil`, `boolean`, `int`, `float`, `string`, `vec2`, `vec3`, `vec4`, `entity`, `enumeration`, `optional`, `list` and `record`. Typed Zig helpers (`functionFrom`, `enumDescOf`, `recordDescOf`) derive descriptors and call thunks from ordinary Zig function signatures, so the descriptor cannot drift from the implementation.

Registration is a transactional batch owned by one module: an invalid descriptor, a name that belongs to another owner or an unresolved enum/record reference rejects the whole batch and leaves the registry unchanged. Each name has a stable id and each signature a schema hash, so providers and tools can detect changes. When the owning module unloads, all of its descriptors and event subscriptions are revoked and later calls fail with a deterministic error.

A package registers only when the host provides the registry, and declares `engine.script.api/1` as an optional capability. Without a scripting host the package works unchanged as a plain Zig module.

## Intentional exposure

Nothing is exposed by reflection alone. A component is reachable from scripts only when a `ComponentDesc` grants it, and then only with the declared access (`read_only` rejects writes). Native methods are never exposed automatically. If a capability is not described, it does not exist for scripts. Review the descriptor list, which `zengy script typings` and the catalog JSON make visible, as the scripting surface of your game.

## Execution semantics

Every call is validated **before** the handler runs and the result is validated **after**:

- arity and parameter types, enum membership, list/string length, vector and entity types;
- entity liveness and generation (a destroyed or recycled entity is a `stale_entity` error, never undefined behaviour);
- thread affinity (`main` by default; render-thread affinity cannot be declared), scheduler phase for write access, required capability, and the `unsafe` flag;
- recursion depth (limit 8) and a cancellation flag.

Failures are structured errors with a code (`unknown_function`, `arity`, `type_mismatch`, `out_of_bounds`, `stale_entity`, `capability_unavailable`, `wrong_thread`, `phase_not_permitted`, `read_only`, `unexposed`, `recursion_limit`, `cancelled`, `handler_failed`, `invalid_result`, `unknown_event`) plus the function name and parameter. A handler may return any Zig error set; it becomes `handler_failed` with the function name.

Hard limits: 16 arguments, lists of 1024 items, strings of 4096 bytes, value nesting depth 4, records of 32 fields.

## Performance

Each call gets a per-call arena released when the call returns, so marshalling never leaks even when scripts fail. Dispatch is by a precomputed id, not by string lookup. The cost of a call is one validation pass over the arguments, one copy of strings and lists into the arena, and the handler. Calls are cheap enough for gameplay logic every frame; do not use them for per-vertex or per-pixel loops. Expose coarse operations (a query that returns a list) instead of fine-grained ones that scripts would call thousands of times.

## Trust boundaries

Scripts are game code you ship, not a sandbox for hostile code. The registry protects the engine from mistakes: invalid arguments, stale handles, wrong thread or phase and runaway recursion are rejected. It does not limit CPU time or memory of the script itself, and it does not make an `unsafe` function safe. Mark a function `unsafe` when it can corrupt state or reach the file system or network, and leave unsafe APIs disabled in registries that run third-party scripts. Never load scripts of unknown origin into a game that holds credentials or user data.

## Reload and lifecycle

`ScriptingHost.reloadScript` replaces a module transactionally: the new module must load, expose the required entry points and accept the declared state schema; otherwise the old module stays live unchanged. On success the previous handle becomes stale permanently and event subscriptions move to the new module. `requestReload` queues a reload that the `script.apply_reloads` system applies at a safe boundary before update. An error policy chooses whether a failing script stays active (`propagate`) or is disabled until it is reloaded (`disable_script`).

## Writing a provider for another language

A provider implements the runtime vtable (`create`, `load`, `invoke`, `unload`, `destroy`) and may add `has_function`, `export_state`, `import_state`, `generate_typings` and `free_typings`. It reads descriptors through the bridge (`snapshot`, `callApi`, `subscribeApiEvent`). The SDK test suite contains a fake runtime that enumerates descriptors and calls package functions as a conformance example. Lua and JavaScript providers and automatic exposure of native methods are not implemented.

## See also

- [Python generated modules](python/generated-modules.md)
- [zengy script typings](../../cli/script.md)
- [Scripting runtimes](../../packages/creating/scripting-runtimes.md)

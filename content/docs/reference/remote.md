# Remote inspection

**Namespace:** `@import("remote")` (optional `remote` package, not part of the SDK facade)

The optional [remote package](../packages/official/remote.md) provides development-only remote inspection over JSON-RPC 2.0 (`engine.remote/1`): `RemoteInspectorService` for live ECS inspection, reflected component edits, profiler pass timings, panel listing and pointer focus, with an optional `RemoteIntegration` that routes edits through the application's own history and publishes panels. It is not exported by `@import("zengy")`; add the package as a dependency and register its `module()` explicitly. Inspect request/response contracts and tests before enabling it. Keep transport and access restricted; do not assume authentication or multiplayer replication. See the package documentation for scope.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [remote: src/remote.zig](https://github.com/zengyengine/remote/blob/main/src/remote.zig)
- [remote: tests/remote_tests.zig](https://github.com/zengyengine/remote/blob/main/tests/remote_tests.zig)

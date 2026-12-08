# Plugin registration

**Namespace:** `zengy.App`

`addPlugin(Plugin)`, `addPluginWithConfig`, `ensurePlugin`, `hasPlugin`, `isPluginActive`, `pluginState`, `currentPluginOwnerId`, `registerPluginCleanup`, `registerPluginSchema`, `registerPluginMigration`. Stable `id`, `build` and optional lifecycle hooks; dependencies are plugin types. Native extensions use the separate `zengy.core.abi` host contract. Static registration is before initialization; no arbitrary hot reload.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/main/src/core/app.zig)
- [src/core/abi.zig](https://github.com/zengyengine/zengy/blob/main/src/core/abi.zig)

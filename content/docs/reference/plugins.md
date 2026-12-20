# Plugin registration

**Namespace:** `zengy.App`

`addPlugin(Plugin)`, `addPluginWithConfig`, `ensurePlugin`, `hasPlugin`, `isPluginActive`, `pluginState`, `currentPluginOwnerId`, `registerPluginCleanup`, `registerPluginSchema`, `registerPluginMigration`. Stable `id`, `build` and optional lifecycle hooks; dependencies are plugin types. Native extensions use the separate `zengy.core.abi` host contract. Static registration is before initialization; no arbitrary hot reload.

`abi.PluginHost` rejects a native plugin with an empty `plugin_id` (`error.InvalidPluginId`) or with the same ID as an active plugin (`error.DuplicatePluginId`) before its `load` callback runs. Unloading frees the plugin's slot for the next load and increments its generation, so an old `PluginHandle` stays stale. Service lookups made during a plugin's `load` or `start` record it as a consumer of the providing plugin: `unloadPlugin` on that provider returns `permission_denied` while consumers remain, and `PluginHost.deinit` unloads consumers before their providers. Lookups outside `load` and `start` are not tracked, so acquire service pointers in those phases.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)
- [src/core/abi.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/abi.zig)

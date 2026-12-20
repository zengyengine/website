# Custom asset importers

Implement an importer without editing engine core.

Provide an importer descriptor and register through `assets.registerPluginImporter`. Resolve format by extension and priority, return allocator-owned artifact data, reject invalid input and test reload/dependency behavior. Asset import tasks must not mutate the world from workers; publish on the host thread. `registerPluginImporter` records the importer as owned by the plugin that is building, and the SDK removes it automatically when that plugin rolls back or stops.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/assets/assets.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/assets/assets.zig)

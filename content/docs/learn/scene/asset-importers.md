# Asset importers

Load a custom file format through your package.

Implement an `ImporterDescriptor` with a unique `id`, the format extension, priority, `version` and import callback. Bump `version` whenever the importer's output changes for the same input, because it is part of the cook cache key. Register using `zengy.assets.registerPluginImporter(app, descriptor)` while your plugin builds or starts so cleanup is associated with its owner; the importer is removed when that plugin rolls back or stops. A callback receives allocator, URI and raw bytes, and returns an `AssetArtifact`. Validate input and handle malformed data. Asynchronous import work must publish results on the host thread using `AssetRequest.complete`.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/assets/assets.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/assets/assets.zig)

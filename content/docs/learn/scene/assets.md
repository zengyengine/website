# Assets

Load resources once and reuse their handles.

`AssetService.loadFromBytes(uri, bytes)` resolves an importer, caches by URI and returns a generational handle. `getBytes` reads cached data; `getVersion` observes reloads. `loadTypedFromBytes` adds decoded typed data. Reload failures should not destroy the previously active asset. Track dependencies and use `unloadIfUnreferenced` where appropriate. A URI is a cache identity, not a guarantee of filesystem or network loading; pass source bytes, or register an asset source (such as `FilesystemAssetSource`) and loader and call `loadUri` or `load(T, uri)`.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/assets/assets.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/assets/assets.zig)

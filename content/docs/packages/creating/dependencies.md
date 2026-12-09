# Dependencies

Compose packages without duplicating lifecycle graphs.

Declare `pub const dependencies = .{ OtherPlugin };` on a plugin type. `app.ensurePlugin` preserves previously selected configuration. Zig dependencies in `build.zig.zon`, managed package dependencies and runtime plugin lifecycle dependencies are separate layers. Use capability requirements when implementing modules and verify the resulting order. Do not rely on registration order alone for inter-system ordering.

## Managed package graph

Declare exact dependencies in `zengy.toml` independently from legacy `[[dependency]]` provisioning hooks:

```toml
[[requires]]
name = "character"
version = "0.1.0"

[[requires]]
name = "weather"
version = "1.2.0"
source = "developer/weather@v1.2.0"

[[requires]]
name = "shared"
version = "0.1.0"
source = "../shared"
```

An omitted source resolves to `zengyengine/<name>` on GitHub at the exact `v<version>` tag from `version`. A Git source requires an explicit tag or commit and is locked to an immutable commit and archive hash. Local paths are relative to the declaring editable package; remote manifests cannot request local paths. The managed resolver orders dependencies before dependents, rejects incompatible versions and cycles, and preserves shared dependencies on removal.

Static packages can import a dependency's selected module in their `createZengyModule` build function. Do not link a second SDK instance into a managed composition. Runtime capabilities remain the responsibility of the module graph.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/main/src/core/app.zig)
- [src/core/module_registry.zig](https://github.com/zengyengine/zengy/blob/main/src/core/module_registry.zig)

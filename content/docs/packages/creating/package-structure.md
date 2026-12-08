# Package structure

Organize distribution and runtime integration.

A typical package has `build.zig`, `build.zig.zon`, `src/root.zig` (or the module root you declare), tests and a README. The current author CLI scaffolds `zengy.plugin.toml` for metadata. Sections include `[plugin]`, `[compatibility]`, `[entrypoints]`, `[features]`, `[provides]`. `build.zig.zon` owns Zig dependencies; `zengy.toml` describes integration for managed installation and may also contain legacy provisioning metadata. Do not confuse these manifests or introduce a new file format in documentation without implementing it. Pure libraries may omit plugin entrypoints.

## Managed integration manifest

```toml
name = "weather"
version = "0.1.0"
engine = "0.3.0"

[integration]
registration = "static"
module = "weather"
entry = "module"
```

Use `registration = "ui-frontend"` with the frontend module, entry and format for a UI parser. Native extensions use `registration = "native"` without module or entry fields; the installer builds the shared library and the runtime loads it using the C ABI. The existing author CLI scaffold is a static Zig package starter and is not automatically a managed integration manifest. Consult the [dependency guide](dependencies.md) for `[[requires]]` edges.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [tools/cli/plugin_manifest.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_manifest.zig)
- [tools/cli/pkg_manifest.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/pkg_manifest.zig)

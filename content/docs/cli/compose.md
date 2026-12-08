# zengy compose (candidate)

The independent SDK candidate adds a developer-facing composition prototype. It is not yet invoked automatically by `zengy add`.

For an existing Zig project that declares the SDK and selected local package dependencies, provide their `zengy.toml` manifests in dependency-first order:

```sh
zengy compose path/to/package/zengy.toml
```

The generator writes `.zengy/generated/packages.zig` and `.zengy/generated/composition.zig` without overwriting `build.zig` or `build.zig.zon`. The project's build script can delegate to the generated build function:

```zig
const std = @import("std");

pub fn build(b: *std.Build) void {
    @import(".zengy/generated/packages.zig").build(b);
}
```

Then run the composed runtime:

```sh
zengy run --project-runtime --ticks 120
```

Static packages must export a consumer-owned build factory and declare registration metadata in their package manifest. The factory receives the existing SDK instance, so the engine does not import the optional package and ECS types are not duplicated. UI frontends declare their format and entrypoint. Native libraries are activated separately through the project manifest.

The generated integration is undergoing CI validation. Automatic acquisition of integration metadata from verified package archives, project scaffolding, install-to-compose wiring, and lifecycle management remain pending. Only compose packages whose source and build scripts you trust.

See the [candidate integration contract](https://github.com/zengyengine/zengy/blob/refac/optional-official-packages/tests/integration/project-runtime/INTEGRATION_CONTRACT.md).

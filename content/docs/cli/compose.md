# zengy compose

Managed projects automatically regenerate composition from the lock during add/install/remove and run. Explicit compose is an advanced operation for manually composed Zig consumers.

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

Managed installation obtains integration metadata from verified package sources and maintains the lock and generated composition automatically. Explicit composition requires the consumer to provide matching dependencies. Only compose packages whose source and build scripts you trust.

See the [integration contract](https://github.com/zengyengine/zengy/blob/v0.3.0/tests/integration/project-runtime/INTEGRATION_CONTRACT.md).

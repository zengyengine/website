# zengy add

```sh
zengy add physics-jolt
zengy add navigation
zengy add owner/repository@v1.0.0
zengy add ./my-native-package
```

The independent SDK candidate resolves official package names from the [registry](https://github.com/zengyengine/registry), rather than a built-in list. A compatible published release is required. A source snapshot marked as a migration candidate is not a published release.

Official native plugins are installed into commit-addressed project directories under `.zengy/plugins/<package>/<commit>/`. The installer records the entry library for each installed package. Activation is explicit:

```toml
[game]
title = "My Game"
mode = "headless"
plugins = ["physics-jolt"]
```

The command does not edit this list automatically. A project may also specify an explicit shared-library path. Installed but unselected libraries are not loaded by the candidate runtime.

Static Zig modules and static scripting providers require a project with `build.zig.zon`. Adding the dependency does not automatically compose the runtime or register arbitrary module APIs. Follow the package's integration instructions. Run a project-owned composition with `zengy run --project-runtime` or its `zig build run` step (see [run](run.md)). Automatic project composition, dependency locking and unified removal remain unfinished.

Install only trusted code. `--fork=/path/to/zengy` is a development override for compatible native plugin builds; official source references are selected by the registry, not `--ref`.

## See also

- [CLI](README.md)
- [Official packages](../packages/official/README.md)

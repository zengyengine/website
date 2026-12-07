# zengy add

```sh
zengy add physics-jolt
zengy add navigation
zengy add navigation@0.1.0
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

Static Zig modules and static scripting providers require a project with `build.zig.zon`. Adding the dependency does not yet invoke the composer automatically. The candidate `zengy compose` command generates registration from explicitly supplied local package manifests. Follow the package's integration instructions. Run a project-owned composition with `zengy run --project-runtime` or build its `runtime` step (see [run](run.md)). Automatic install-to-compose wiring and unified removal remain unfinished.

Install only trusted code. `--fork=/path/to/zengy` is a development override for compatible native plugin builds; official source references are selected by the registry, not `--ref`.

## Versions and source locking

The independent SDK candidate resolves compatible stable releases by default, or an exact version with `package@version`. The requested release may declare exact dependencies on other published packages. The entire request is checked for missing versions, cycles and module collisions before installation.

After a successful official installation, the CLI records the chosen package version, commit, Zig hash and module in `zengy.lock.json`. Commit this file with the project. Subsequent official requests preserve existing pins rather than automatically upgrading packages. An incompatible request fails explicitly. This does not activate installed native plugins or register static modules.

The initial lock implementation does not cover local or arbitrary Git packages, offline restoration, upgrades, removal or transactional rollback. Registry metadata still needs to be available for resolution. The candidate has not yet been released.

## See also

- [CLI](README.md)
- [Official packages](../packages/official/README.md)

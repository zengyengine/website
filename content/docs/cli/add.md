# zengy add

```sh
zengy add physics-jolt
zengy add navigation
zengy add navigation@0.1.0
zengy add owner/repository@v1.0.0
zengy add ./my-native-package
```

The independent SDK candidate resolves official package names from the [registry](https://github.com/zengyengine/registry), rather than a built-in list. A compatible published release is required. A source snapshot marked as a migration candidate is not a published release.

Official native plugins are installed into commit-addressed project directories under `.zengy/plugins/<package>/<commit>/`. The installer records the entry library for each installed package. For managed projects, the explicit `add` request selects the installed native revision in the generated composition. Unmanaged projects select native plugins explicitly:

```toml
[game]
title = "My Game"
mode = "headless"
plugins = ["physics-jolt"]
```

The command does not edit this list automatically. A project may also specify an explicit shared-library path. Installed but unselected libraries are not loaded by the candidate runtime.

Static Zig modules and static scripting providers require a project with `build.zig.zon`. For managed projects, the installer reads the integration manifest at the selected commit, validates its identity and regenerates registration for the locked packages. Unmanaged projects can use `zengy compose` with explicit local manifests and run their own runtime. Community/local static package automation is not complete.

Install only trusted code. `--fork=/path/to/zengy` is a development override for compatible native plugin builds; official source references are selected by the registry, not `--ref`.

## Versions and source locking

The independent SDK candidate resolves compatible stable releases by default, or an exact version with `package@version`. The requested release may declare exact dependencies on other published packages. The entire request is checked for missing versions, cycles and module collisions before installation.

After a successful official installation, the CLI records the chosen package version, commit, Zig hash and module in `zengy.lock.json`. Commit this file with the project. Subsequent official requests preserve existing pins rather than automatically upgrading packages. An incompatible request fails explicitly. Managed projects also persist direct roots, dependency edges and integration metadata; generated native selection is revision-specific.

The lock supports registry-based official package restoration and managed direct-root removal/update. It does not cover arbitrary Git or local packages, completely offline restoration, concurrent writers or full crash recovery. The candidate has not yet been released.

## See also

- [CLI](README.md)
- [Official packages](../packages/official/README.md)

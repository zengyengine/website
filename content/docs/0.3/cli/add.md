# zengy add

```sh
zengy add physics-jolt
zengy add navigation
zengy add navigation@0.1.0
zengy add owner/repository@v1.0.0
zengy add ./my-native-package
```

Official names follow the GitHub organization convention, not a central catalog. `zengy add <name>` resolves to the newest stable `v<MAJOR>.<MINOR>.<PATCH>` tag of `zengyengine/<name>`. `zengy add <name>@<version>` pins `v<version>` of the same repository. The CLI does not read the [registry](https://github.com/zengyengine/registry). A published GitHub release tag is required; a branch or an unpublished snapshot is not installable.

> **Release note:** the published v0.3.0 CLI resolves official names through the registry. The GitHub convention described on this page is the behaviour of the next CLI release. Until that release is published, use `zengy add zengyengine/<name>@v<version>`, which works in both.

Official native plugins are installed into commit-addressed project directories under `.zengy/plugins/<package>/<commit>/`. The installer records the entry library for each installed package. For managed projects, the explicit `add` request selects the installed native revision in the generated composition. Unmanaged projects select native plugins explicitly:

```toml
[game]
title = "My Game"
mode = "headless"
plugins = ["physics-jolt"]
```

The command does not edit this list automatically. A project may also specify an explicit shared-library path. Installed but unselected libraries are not loaded by the runtime.

Static Zig modules and static scripting providers require a project with `build.zig.zon`. For managed projects, the installer reads the integration manifest at the selected commit, validates its identity and regenerates registration for the locked packages. Unmanaged projects can use `zengy compose` with explicit local manifests and run their own runtime. Managed GitHub and editable local packages use the same generated composition. Git sources require an explicit tag or 40-character commit; local paths must identify a directory containing `zengy.toml`.

Install only trusted code. `--fork=/path/to/zengy` is a development override for compatible native plugin builds. `--ref` is not supported: select official versions with `name@version` and GitHub sources with `owner/repo@ref`.

## Versions and source locking

The managed CLI resolves compatible stable releases by default, or an exact version with `package@version`. The requested release may declare exact dependencies on other published packages. The entire request is checked for missing versions, cycles and module collisions before installation.

After a successful managed installation, the CLI records the chosen package version, commit, Zig hash and module in `zengy.lock.json`. Commit this file with the project. Subsequent official requests preserve existing pins rather than automatically upgrading packages. An incompatible request fails explicitly. Managed projects also persist direct roots, dependency edges and integration metadata; generated native selection is revision-specific.

GitHub entries store immutable commit and archive pins. Editable local sources store a relative path, not a content hash; local native libraries are rebuilt before a managed run. Git and local dependencies may declare exact package requirements (see [Dependencies](../../packages/creating/dependencies.md)). Managed operations use an exclusive operation lock and a recovery journal. In-place updates of Git/local roots are not supported; explicitly remove and add the desired source. See [Package lifecycle](package-lifecycle.md).

## See also

- [CLI](README.md)
- [Official packages](../../packages/official/README.md)

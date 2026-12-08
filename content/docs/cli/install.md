# zengy install

```sh
zengy install
```

Alias: `zengy i`. The managed-project candidate restores registry and Git sources from the version, commit and hash recorded in `zengy.lock.json`, without resolving newer releases through the registry. It can still require network access to download those pinned archives. Native libraries are rebuilt when necessary and composition is regenerated for managed projects.

The command also processes explicit native plugin selections in `game.toml`. An explicit shared-library path is checked for existence rather than treated as an install spec. Installed but unselected libraries are not loaded by directory discovery. A local checkout may be selected for native development using `--fork=<checkout>` or `ZENGY_FORK`.

Editable local entries are restored from the relative source directory stored in the lock. The same directory layout and integration metadata must be available. Interrupted managed operations can recover their recorded metadata; see [Package lifecycle](package-lifecycle.md).

## See also

- [CLI](README.md)
- [Package lifecycle](package-lifecycle.md)

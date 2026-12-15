# Package lifecycle

```sh
zengy add navigation
zengy install
zengy update navigation
zengy update navigation@0.1.0
zengy remove navigation
```

The managed lock stores direct roots, dependency edges, integration manifests and source identities. GitHub and Git sources carry immutable commits and archive hashes; editable local sources carry relative paths. Removal prunes only dependencies not required by any remaining root, and refuses removal of packages still needed by another root. Dependencies explicitly added by the project remain selected even when a dependent is removed.

Update resolves one direct root while retaining other roots and their pins. A root required by another root cannot be updated independently by this initial implementation. Explicit native selections in the game manifest may require manual adjustments. Runtime composition pins native libraries by revision; installed artifacts are retained as inactive cache when removed.

Managed `add`, `install`, `remove`, `update`, `compose` and `run` serialize through `.zengy/operation.lock`. Mutating commands snapshot the build files, lockfile and generated composition in `.zengy/transaction.json`. If a process terminates unexpectedly, confirm that no CLI or runtime process is still using the project before removing the stale operation lock. The next managed command restores the journaled metadata. Do not manually delete the journal. This does not undo arbitrary third-party build script side effects, cached binaries, edits by other tools or guarantee recovery after power loss.

Git and local roots require explicit remove/add to change their source. Local native packages use a separate `@local` slot and are rebuilt on managed runs.

These operations are available in v0.3.0. Package availability depends on a compatible `v<version>` tag in the package's GitHub repository.

## See also

- [add](add.md)
- [install](install.md)

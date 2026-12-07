# Package lifecycle (candidate)

```sh
zengy add navigation
zengy install
zengy update navigation
zengy update navigation@0.1.0
zengy remove navigation
```

The managed official-package lock stores direct roots, dependency edges, immutable source commits, archive hashes and integration manifests. Removal prunes only dependencies not required by any remaining root, and refuses removal of packages still needed by another root. Dependencies explicitly added by the project remain selected even when a dependent is removed.

Update resolves one direct root while retaining other roots and their pins. A root required by another root cannot be updated independently by this initial implementation. Explicit native selections in the game manifest may require manual adjustments. Runtime composition pins native libraries by revision; installed artifacts are retained as inactive cache when removed.

The implementation protects the build manifest against ordinary update/removal errors before the lock is committed, but does not yet provide full transactional crash recovery, concurrent-writer safety or unified Git/local package locking.

These commands are undergoing candidate CI validation. They are not an announcement of published package availability.

## See also

- [add](add.md)
- [install](install.md)

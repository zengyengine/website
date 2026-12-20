# First package

Start a normal Zig package and add the Zengy SDK as a dependency for its public module and tests. Keep `build.zig.zon` as the package metadata and dependency manifest.

A static engine extension should expose a public build factory such as `createZengyModule`. Use the signature shown in [Using packages](../using-packages.md): the factory receives the consuming game's SDK dependency and the already selected package modules, and must use them instead of resolving another SDK dependency. The package can also expose a runtime module descriptor with explicit capabilities and requirements. Zig Build dependencies and runtime module requirements are distinct contracts.

Test the package independently, then add it as a dependency to a small external game and test the real consumer integration. Do not rely on the Zengy CLI, generated composition, an official package allowlist, or private engine implementation imports.

# First package

Start a normal Zig package and add the Zengy SDK as a dependency for its public module and tests. Keep `build.zig.zon` as the package metadata and dependency manifest.

A static engine extension should expose a public build factory such as `createZengyModule`. Its exact signature is a package API; follow the current SDK integration guide and ensure the factory receives the SDK instance selected by the consuming game. The package can also expose a runtime module descriptor with explicit capabilities and requirements. Zig Build dependencies and runtime module requirements are distinct contracts.

Test the package independently, then add it as a dependency to a small external game and test the real consumer integration. Do not rely on the Zengy CLI, generated composition, an official package allowlist, or private engine implementation imports.

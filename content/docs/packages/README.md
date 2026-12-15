# Packages

Zengy uses Zig's package manager for dependencies. A game declares the packages it uses in `build.zig.zon`, then wires public package modules explicitly in its `build.zig` and application code. Official and community packages use the same integration contracts.

The core SDK does not download or select packages, and it works without any official provider. Add only packages your game needs. Keep package versions and compatibility constraints aligned with the SDK release.

- [Use packages](using-packages.md)
- [Official packages](official/README.md)
- [Community packages](community/README.md)
- [Create packages](creating/README.md)

For older managed installation instructions, see the [0.3 package CLI archive](../0.3/cli/packages.md).

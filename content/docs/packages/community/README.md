# Community packages

Community packages may be published in independent Git repositories. Add them to the game's `build.zig.zon` with Zig's package manager and compose their public modules in the project build. The same SDK extension contracts are available to official and community packages; no registry listing or engine code change is required.

Before using a package, review its source, license, SDK compatibility, platform support, build factory, runtime capabilities, and tests. Native shared libraries execute with the game's process privileges and should only come from trusted sources.

- [Package dependencies](../creating/dependencies.md)
- [Create a package](../creating/README.md)

# Package structure

A Zig package commonly contains `build.zig`, `build.zig.zon`, a public module under `src/`, tests, examples, a README, and a license. Use `build.zig.zon` for package version and Zig dependencies. A package does not need a global Zengy manifest or a Zengy authoring CLI.

Static extensions should document their public module and build factory, SDK compatibility, required dependency modules, and runtime registration contract. Native extensions should document the C ABI version, permissions or capabilities they request, how to build the library, and how consumers package it. Scripting providers own their language metadata and tools.

Use a package-local manifest only for information needed by that package or its own tooling; the core SDK does not require a shared plugin manifest.

## See also

- [Create a package](README.md)
- [Using packages](../using-packages.md)

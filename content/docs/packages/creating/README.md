# Creating packages

Create a Zig package with `zig init`, `build.zig`, `build.zig.zon`, public module sources, tests, and documentation. You do not need a Zengy authoring CLI or a global integration manifest. Packages should work through ordinary Zig dependencies and public SDK contracts.

For a static extension, expose a documented build factory that accepts the consuming project's selected SDK dependency and its required dependency modules. Avoid creating a second copy of the SDK. Describe runtime module registration and capabilities separately from Zig build dependencies.

- [First package](first-package.md)
- [Package structure](package-structure.md)
- [Dependencies](dependencies.md)
- [Testing](testing.md)
- [Plugin API](plugin-api.md)
- [Configuration](configuration.md)
- [Components and systems](components-and-systems.md)
- [Resources and events](resources-and-events.md)
- [Custom asset importers](asset-importers.md)
- [Extending physics](extending-physics.md)
- [Extending rendering](extending-rendering.md)
- [Native extensions](native-extensions.md)
- [Scripting runtime packages](scripting-runtimes.md)
- [Publishing](publishing.md)

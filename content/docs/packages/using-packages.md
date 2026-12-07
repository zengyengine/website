# Use packages

The independent SDK candidate has no mandatory official package implementations. Choose extensions in the consuming project and use a published version compatible with its SDK.

Native plugins are executable code with host privileges. Install only trusted packages. Declare installed native package names or explicit library paths in `[game].plugins` to activate them. Merely having libraries on disk does not activate them.

Static Zig packages must be linked into the project's build and integrated through documented APIs or module registration. For example, a project can register a custom static provider through its own runtime composition. Pure libraries do not require lifecycle registration. Installing a static package is not the same as building or composing it.

During migration, consult each package's tested SDK version. Registry candidates are not available releases. Unified dependency persistence, automatic static provider composition and removal are pending.

## See also

- [Add](../cli/add.md)
- [Official packages](official/README.md)
- [Creating packages](creating/README.md)

# Use packages

The independent SDK candidate has no mandatory official package implementations. Choose extensions in the consuming project and use a published version compatible with its SDK.

Native plugins are executable code with host privileges. Install only trusted packages. Managed projects activate installed native packages through the generated composition. Unmanaged projects declare installed native package names or explicit library paths in `[game].plugins` to activate them. Merely having libraries on disk does not activate them.

Managed static packages are linked and registered by the Project Composer from their integration manifests. Unmanaged Zig projects link and register them through the documented APIs. For example, a project can register a custom static provider through its own runtime composition. Pure libraries do not require lifecycle registration. Installing a static package is not the same as building or composing it.

During migration, consult each package's tested SDK version. Registry candidates are not available releases. The managed candidate supports a shared lockfile, automatic provider composition, exact dependency edges and root removal; validation and publication are separate steps.

## See also

- [Add](../cli/add.md)
- [Official packages](official/README.md)
- [Creating packages](creating/README.md)

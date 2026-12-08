# First package

Create a minimal reusable Zig plugin.

From a parent directory, run `zengy plugin new community.health my-health`, then `zengy plugin add-engine /path/to/zengy my-health`. Inspect the generated manifest, source and Zig build files. Use `zengy plugin build my-health` and `zengy plugin test my-health`. The legacy starter alone is not a managed integration. Add zengy.toml and the createZengyModule factory shown in the [static provider fixture](https://github.com/zengyengine/zengy/tree/v0.3.0/tests/integration/composer/provider). A managed game can then install it with `zengy add ../my-health` and automatically compose it; unmanaged Zig consumers wire their own build. Keep public APIs in the root module and test actual consumer integration.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [tools/cli/plugin_commands.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_commands.zig)

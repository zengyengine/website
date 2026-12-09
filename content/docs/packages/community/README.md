# Community packages

Community packages may be published in independent Git repositories. Official packages live in the zengyengine GitHub organization. Community GitHub and local sources are installed explicitly from their own repositories, with no listing required. A managed project can add a trusted static module, UI frontend or native extension from `owner/repository@tag`, a full commit pin or a local directory. The package must declare a compatible `zengy.toml` integration manifest. See [Dependencies](../creating/dependencies.md) and [add](../../cli/add.md). Names in tutorials such as inventory or navigation are examples, not published catalog entries. Check the package license, platform support, engine revision and tests before using it.

## See also

- [Compatibility](compatibility.md)
- [Readme](../creating/README.md)

## Source reference

- [tools/cli/install.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)
- [tools/cli/plugin_commands.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_commands.zig)

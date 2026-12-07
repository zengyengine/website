# Publishing packages

Distribute an independently versioned package.

Publish a source repository with a clear license, version tag, matching Zig manifest and README. Document supported engine versions, installation path (static or native), requirements, public entrypoint, examples and limitations. Pin external dependencies; avoid floating branches. Test clean installation on every advertised platform. There is no Zengy registry submission command or marketplace yet.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [tools/cli/plugin_commands.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_commands.zig)
- [tools/cli/install.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)

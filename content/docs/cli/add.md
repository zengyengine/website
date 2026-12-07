# zengy add

\`\`\`sh
zengy add physics-jolt
zengy add navigation
zengy add owner/repository@v1.0.0
zengy add ./my-native-package
\`\`\`

Official package identities are part of the SDK. Optional standalone packages resolve a compatible published version through the [official registry](https://github.com/zengyengine/registry). Registry metadata identifies an immutable source commit, Zig package hash, SDK version and native ABI when applicable. A missing compatible release is an explicit error, not a fallback to a moving branch. The bundled Character, Python, UI Markup and Remote integrations are already present in the composed SDK.

Native plugins are compiled into shared libraries under `.zengy/plugins/`. Navigation is a Zig module and needs a Zig project. Its source dependency is added to the project's manifest; import and module registration remain explicit. Only install trusted source code. For local SDK development, `--fork=/path/to/zengy` overrides the package's SDK checkout. Official package versions no longer use `--ref`.

The command does not edit the plugin list in `game.toml` or automatically register arbitrary Zig modules.

## See also

- [CLI](README.md)
- [Official packages](../packages/official/README.md)
- [Installer source](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)

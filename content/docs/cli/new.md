# zengy new

```sh
zengy new my-game
zengy new my-game -T zeng
zengy new my-game --template edge
```

The managed-project candidate creates a Zig project, a game manifest, a managed profile marker and generated runtime composition. No optional package or scripting language is installed implicitly. The initial Zeng preset selects headless; Edge selects desktop. These preset contents are provisional, not a final template distribution contract.

During SDK development, configure `ZENGY_SDK_SOURCE` with a local SDK checkout or immutable SDK archive. The release CLI is intended to provide a pinned SDK source automatically. The target directory must not already exist.

Commit `build.zig`, `build.zig.zon`, `game.toml`, `.zengy-project` and the lockfile when present. Do not commit the generated `.zengy/` cache. Use `zengy install` to restore dependencies after checkout.

## See also

- [CLI](README.md)
- [Using packages](../packages/using-packages.md)

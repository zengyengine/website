# zengy new

```sh
zengy new my-game
```

The independent SDK candidate scaffolds a minimal `game.toml` without installing optional packages or a scripting language. Its default mode is headless. Select the providers your project needs explicitly.

This candidate does not yet generate a complete Zig build project or automatically compose static providers. Use a separate Zig project for static modules until the project-generation workflow is complete. The planned template interface uses only `-T` or `--template`; it does not introduce a language-selection option.

Use a new directory to avoid overwriting an existing manifest.

## See also

- [CLI](README.md)
- [Using packages](../packages/using-packages.md)

# List packages

```sh
zengy list-official
zengy packages
```
`list-official` lists installable official native solver packages. `packages` prints a diagnostic module/provider graph, not a list of dependencies in your game. `zengy plugin list .` finds local static plugin manifests. None is a community registry search or a unified installed-package inventory. There is no top-level remove command yet.

## See also

- [Readme](README.md)

## Source reference

- [tools/cli/catalog.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/catalog.zig)
- [tools/cli/main.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/main.zig)

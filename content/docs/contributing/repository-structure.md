# Repository structure

| Path | Purpose |
| --- | --- |
| `src/core/` | Headless application, ECS and lifecycle contracts |
| `src/` other domains | Integrated engine features |
| Official package repositories | Independent source integrations under [zengyengine](https://github.com/zengyengine) |
| `apps/runtime/` | Manifest-driven runner |
| `tools/cli/` | Project scaffolding, install and diagnostics |
| `build/` | Module, app, example and test composition |
| `examples/` | Demonstrations and integration exercises |
| `tests/` | Fixtures, projects and golden captures |
| Website repository | Public manuals, reference and contribution guides |

`src/core/` does not import higher-level packages. The independent SDK candidate keeps official provider source pins in `tests/integration/official/`, enabled only by `-Dofficial-integrations=true`. The core module graph and default runtime do not import these implementations. Project-owned static compositions use the public runtime build entrypoint instead. The public SDK exposes integrated namespaces; avoid making every internal module an external dependency. The CI architecture checker reads the classification table in `build/module-classification.md`; keep it synchronized with actual `b.addModule` names.

## See also

- [Readme](README.md)

## Source reference

- [tools/ci/check_architecture.py](https://github.com/zengyengine/zengy/blob/main/tools/ci/check_architecture.py)
- [build/modules.zig](https://github.com/zengyengine/zengy/blob/main/build/modules.zig)
- [src/engine.zig](https://github.com/zengyengine/zengy/blob/main/src/engine.zig)
- [src/zengy.zig](https://github.com/zengyengine/zengy/blob/main/src/zengy.zig)

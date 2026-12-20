# Repository structure

| Path | Purpose |
| --- | --- |
| `src/core/` | Headless application, ECS, lifecycle, and composition contracts |
| Other `src/` domains | Integrated engine features |
| Official package repositories | Independent source integrations under [zengyengine](https://github.com/zengyengine) |
| `examples/runtimes/zengy-runtime/` | Optional manifest-driven runtime (`zig build runtime`) |
| `include/` | Public C ABI headers for native plugins |
| `tools/ci/` | Continuous integration and architecture checks |
| `build/` | Module, app, example, test, and tool composition |
| `examples/` | Demonstrations and integration exercises |
| `tests/` | Fixtures, projects, and golden captures |
| `template-zig/` | Zig desktop game starter |

`src/core/` does not import higher-level providers. Official package source pins are isolated in maintainer integration fixtures; default SDK builds do not import provider implementations. Games compose providers explicitly through public APIs. Keep `build/module-classification.md` synchronized with public build module names.

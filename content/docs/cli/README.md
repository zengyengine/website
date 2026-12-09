# Command line reference

The official CLI name is `zengy`. This reference describes the published v0.3.0 CLI. Run commands from the project root unless stated otherwise. `zengy` with no arguments runs doctor.

## Contents

- [new](new.md) — Create a project
- [run](run.md) — Launch the runtime
- [compose](compose.md) — Generate an explicit project-owned composition
- [add](add.md) — Install a package
- [install](install.md) — Restore locked sources and install manifest entries
- [Package lifecycle](package-lifecycle.md) — Remove and update managed official packages
- [packages and list-official](packages.md) — Inspect modules and the official GitHub organization
- [doctor](doctor.md) — Inspect core setup
- [script typings](script.md) — Provider-generated editor stubs (SDK 0.4 development line)
- [Package author commands](package-development.md) — Static Zig package tooling (`package new|pack|publish`)
- [Project configuration](project-configuration.md) — game.toml
- [test-scenario](test-scenario.md) — Built-in diagnostic scenario

Additional commands available in `zengy`:

- `build`, `check`, `test`, `fmt`, `info`, `tree`, `clean` — Build, type-check, test, format, inspect dependencies, and clean a managed project
- `export [--output NAME]` — Export a standalone host-platform runtime bundle with assets, scripts, and licenses (SDK 0.4 development line)
- `sdk` — Inspect or rebind the project's SDK source
- `ai` — Install or update AI assistant guidance files in a project
- `plugin` — Legacy native plugin scaffold and build helpers (`plugin new|list|info|validate|build|test|add-engine|install|remove`)

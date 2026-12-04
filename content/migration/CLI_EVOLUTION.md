# CLI evolution — implementation handoff (not public docs)

The desired interface is `zeng new my-game`, `zeng new my-game -t <template>` (or `--template <template>`), `zeng add <package>`, `zeng run`, and eventually a minimal coherent set of list/remove/install/build/test/export commands. Template identifiers and default template content are decisions to implement and verify, not current promises. Keep templates general (for example 2D, 3D, top-down, headless) and do not encode language names into a special CLI language selector. A generic starter must not force an embedded scripting runtime. An external runtime package author supplies manual configuration, file creation, editor setup and registration instructions. Do not introduce `--language`, `--lang`, language-specific CLI subcommands or automatic arbitrary-language scaffolding.

## 1. Make the executable and release usable

Rename the public executable in `build/tools.zig` to `zeng`; decide whether to keep an optional compatibility alias for existing users. Update help, runtime invocation, release staging, smoke tests, docs, and PATH installation. Implement `--help`/`--version` and environment doctor checks (CLI/runtime compatibility, Zig on PATH, supported tools and diagnostics). Do not force Git or Rust for a project that does not need them. Produce a new matching binary bundle and test extraction on Windows/Linux/macOS targets. The manifest currently declares 0.3.0 while observed published releases still use `zigeng` v0.1.8 names.

## 2. Generic project templates

Refactor `tools/cli/project.zig` so `new` has a safe generic template and accepts `-t`/`--template` only for template selection. Reject unknown flags and invalid template names, prevent path traversal and overwrite, validate names, and scaffold atomically. Do not force Python files or typings in the default generic template. Choose and document the exact contents of each supported template based on actual SDK/runtime capabilities. Preserve an explicitly documented manual scripting integration path. No template option should require end users to build the engine repository manually. Test collisions, invalid names, path handling, repeated commands, generated structure, and first-run behavior on each supported OS.

## 3. One package UX, multiple technical integrations

Use `zeng add` as the front door for supported package distributions; distinguish static Zig module wiring, native library installation and pure libraries behind the scenes. Keep `app.addPlugin()` for static integration. Replace or adapt current author `plugin` subcommands to a coherent package-author workflow without inventing a second ecosystem. Do not automatically write gameplay source or register arbitrary scripting runtimes; follow package-specific author instructions. Separate dependency specs from runtime library paths (`game.toml` currently overloads `plugins`), record exact revisions/hashes, make install reproducible and add removal/list. Do not claim a registry before one exists.

The official native installer downloads main by default and the solver manifests depend on `../../..`; a clean game folder may lack that SDK. Fix release-compatible SDK resolution/pinning. Avoid basename-only cache collisions, unsafe shell interpolation and stale tag clones; use argument-vector process execution and validate paths/refs. Refuse to report success if a required library was not produced. Review atomic install/uninstall and failure cleanup; avoid loading unrelated discovered DLLs. Detect mutually exclusive solver choices before startup. Native extensions execute trusted code; clearly document the security boundary.

## 4. Project execution and distribution

Make `run` handle the supported generic project structure and any explicit custom application integration. Support developer builds/tests/export only once implemented; keep compilation details internal for ordinary CLI users. Ensure package providers do not require CLI knowledge of their scripting language. Add release-smoke tests that create a game in a clean directory, run bounded headless and desktop startup, install a solver with no engine checkout, restore dependencies, and remove it. Verify a static Zig package with a separate consumer; test a third-party runtime via manual author instructions. The current runtime chooses Lua by `.lua` suffix and otherwise Python; decouple this only when implementing the generic provider selection contract. Verify conditional UI startup and all optional service dependencies.

## Acceptance

- One user-facing package terminology and consistent CLI help; no language-selection flag.
- Generic template scaffold works without a source checkout and never overwrites existing files.
- New matching CLI/runtime release installs and runs from PATH; `doctor` reports useful failures.
- Package installs are reproducible, use matching SDK/ABI, and clean up on error.
- External scripting author instructions can be followed manually without CLI language dispatch additions.
- Public documentation reflects verified behavior, not future commands; update all `zengy` examples to `zeng` only once implementation and release validation support it.

This handoff belongs outside public `docs/`. Do not implement these features as part of a docs-only replacement unless separately requested.

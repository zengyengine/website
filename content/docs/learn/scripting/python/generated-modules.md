# Provider generated stubs

The Python provider generates editor stubs through the host's `generate_typings` hook. `ScriptingHost.generateTypings(allocator)` returns, for each runtime, deterministic files such as `zengy/__init__.pyi`, `zengy/input.pyi`, `zengy/Key.pyi` and one `zengy/<namespace>.pyi` per registry namespace; release them with `freeTypings`. Writing the files to disk is up to the game's own tooling. This is optional tooling and is not part of the core SDK or Zig Build dependency resolution.

The generated files describe the provider's editor surface. They do not make unsupported CPython packages, native methods, or engine capabilities available at runtime. Check generated stubs against the provider's bridge implementation and tests.

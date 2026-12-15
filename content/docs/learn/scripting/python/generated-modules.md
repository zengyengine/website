# Provider generated stubs

The Python provider may offer generated editor stubs for scripting APIs it exposes. Stub generation and output paths are provider-owned tools: use the command and workflow documented by the exact provider revision in your game. This is optional tooling and is not part of the core SDK or Zig Build dependency resolution.

The generated files describe the provider's editor surface. They do not make unsupported CPython packages, native methods, or engine capabilities available at runtime. Check generated stubs against the provider's bridge implementation and tests.

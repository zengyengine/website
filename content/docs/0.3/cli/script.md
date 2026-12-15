# zengy script typings

> Available from the SDK 0.4 development line. The published v0.3.0 CLI does not include it.

```sh
zengy script typings [--output DIR]
```

Writes the editor-support files that the selected scripting providers derive from the project's registered scripting API. The default output directory is `typings/` inside the project. `--output` must be a relative directory below the project root.

The command is language neutral. It builds the project's own runtime (the static composition that already contains the selected providers and packages), starts it headless without running a game and asks every scripting provider that supplies a typings generator to produce its files. The SDK and the CLI never interpret those files; the provider decides the format. The Python provider emits one `.pyi` stub per registered namespace plus static stubs for its hand-bound natives.

Rules enforced by the runtime before anything is written:

- every provider path must be relative, use `/` separators and contain no `..`;
- two providers may not generate the same file (the command fails instead of overwriting);
- files are written atomically, so an interrupted run never leaves half a stub.

Regenerate after `zengy add`, `zengy remove`, `zengy update` or any change to the descriptors a package registers. A project without a scripting provider, or with providers that have no generator, produces no files and still succeeds. The project must be managed (its runtime is built from the project, with the selected providers compiled in); unmanaged manifest-only projects use the distributed runtime, which contains no providers.

## See also

- [Generic scripting API](../../learn/scripting/api.md)
- [Python generated modules](../../learn/scripting/python/generated-modules.md)
- [Readme](README.md)

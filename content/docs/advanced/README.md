# Advanced

Zengy keeps advanced integration choices in the game or provider package. The SDK does not install providers, generate a universal composition, or package games on the project's behalf.

## Native plugins

Use the public C ABI and `PluginHost` when a shared library is the right extension boundary. The package builds its own library; the game explicitly provides and loads the trusted artifact. See [Native extensions](../packages/creating/native-extensions.md) for ABI, compatibility, ownership, and lifecycle guidance.

## Scripting providers

The generic `ScriptingHost` is optional. A provider owns its VM, bindings, and language-specific tooling. See [Scripting runtime packages](../packages/creating/scripting-runtimes.md).

## Custom runtime

A game can own its `App` and bootstrap, or build the optional manifest-driven `zengy-runtime` from the SDK dependency with the `createRuntime()` helper in the SDK's `build.zig`, passing a composition module with the providers selected by the project. Runtime composition is a project build decision. See the [runtime documentation](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/README.md).

## Headless development

Use a headless SDK profile for simulation and tests that do not need a window or GPU. See [Headless testing](../contributing/headless-testing.md).

## Distribution

Define a `dist` step in the game's `build.zig` to install the executable, assets, native libraries, and license files. The project owns archive or installer creation and must verify the extracted game on each supported platform. See [Using packages](../packages/using-packages.md) for native library responsibilities.

# Build with the Zig SDK

Zengy games are ordinary Zig applications. Declare a Zengy dependency in `build.zig.zon`, obtain it with `b.dependency("zengy", options)` in `build.zig`, and import `sdk.module("zengy")` into your game module. The SDK-only headless profile lets a consumer build without requiring graphics providers.

Use the [Zig template](first-game.md) as a complete desktop example with `run`, `test` and `dist` steps, and the engine's [`architecture-consumer`](https://github.com/zengyengine/zengy/tree/release/0.4/tests/integration/architecture-consumer) fixture as a headless one. The game owns its build graph, entrypoint, and module registration. The SDK does not generate composition source or manage the project lifecycle.

For desktop development, select the profile and optional provider packages documented by the SDK release. Provider source and platform prerequisites remain explicit project dependencies.

## See also

- [SDK reference](../reference/sdk.md)
- [Development setup](../contributing/development-setup.md)

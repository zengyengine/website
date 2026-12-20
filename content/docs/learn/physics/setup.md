# Enable physics

The SDK provides physics contracts; a solver is an optional provider. Add a compatible solver package to the game's `build.zig.zon`, compose it through the provider's public build integration, and register its runtime module or native backend explicitly.

Without a backend, the physics module runs in deterministic no-op mode and service operations such as queries return `MissingPhysicsBackend`. The official [Jolt package](../../packages/official/physics-jolt.md) exposes a `module()` that requires `engine.physics/1`; register it on the same app as the SDK physics module that provides that capability.

Check the solver package's version compatibility, native prerequisites, ABI, and license. A headless game can run physics without a window or GPU when the selected solver supports that profile. Do not load mutually exclusive backends unless the provider documents that configuration.

The game's own Zig Build steps define how to execute a bounded headless simulation and its tests.

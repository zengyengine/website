# Enable physics

The SDK provides physics contracts; a solver is an optional provider. Add a compatible solver package to the game's `build.zig.zon`, compose it through the provider's public build integration, and register its runtime module or native backend explicitly.

Check the solver package's version compatibility, native prerequisites, ABI, and license. A headless game can run physics without a window or GPU when the selected solver supports that profile. Do not load mutually exclusive backends unless the provider documents that configuration.

The game's own Zig Build steps define how to execute a bounded headless simulation and its tests.

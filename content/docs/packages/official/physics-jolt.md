# Physics Jolt package

Jolt is an optional native physics provider maintained at [zengyengine/physics-jolt](https://github.com/zengyengine/physics-jolt). It is built and versioned independently from the core SDK; version 0.2.0 targets SDK 0.4.x and 0.1.0 targets SDK 0.3.x. Add the exact compatible package release to your game's Zig dependencies and follow its build instructions for native prerequisites.

The package pins Jolt Physics v5.7.0 and compiles it from C++ source with Zig, so no separate Jolt installation is needed. Its build installs the `zengy_physics_jolt` shared library, whose `ae_plugin_entry` attaches the solver to the SDK's `engine.physics.backend/6` slot when loaded through `PluginHost`, and also exposes a `physics_jolt` Zig module. Unlike the static packages, it does not provide a `createZengyModule` factory.

The game owns provider selection and distribution. Include required native libraries and their licenses in the project distribution, and verify that the library path and ABI match the runtime. Consult the provider's capabilities and tests for feature-specific limitations; the upstream Jolt API is not exposed automatically.

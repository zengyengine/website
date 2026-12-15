# Physics Jolt package

Jolt is an optional native physics provider maintained at [zengyengine/physics-jolt](https://github.com/zengyengine/physics-jolt). It is built and versioned independently from the core SDK. Add the exact compatible package release to your game's Zig dependencies and follow its build instructions for native prerequisites.

The game owns provider selection and distribution. Include required native libraries and their licenses in the project distribution, and verify that the library path and ABI match the runtime. Consult the provider's capabilities and tests for feature-specific limitations; the upstream Jolt API is not exposed automatically.

# Python scripting package

The PocketPy-based Python provider is an optional package maintained at [zengyengine/scripting-python](https://github.com/zengyengine/scripting-python). It is not imported by the core SDK and is not required for a Zig game. Add a compatible provider dependency and register it explicitly according to its package documentation.

Python tooling, including any editor stubs or language-specific generation, is owned by the provider. Arbitrary pip modules, full CPython compatibility, and unrestricted ECS or physics access are not implied. Check the provider's README and tests for its supported language subset, API surface, and compatibility.

# Python runtime

> **Availability:** Optional static scripting provider; v0.1.0 is published for SDK v0.3.0.

PocketPy implements a Python subset and supplies `zengy` bridge functions and IDE stubs. It is maintained at [zengyengine/scripting-python](https://github.com/zengyengine/scripting-python). No external CPython installation is required. The independent SDK does not import this package. Managed projects select it with zengy add scripting-python; set script_language and entry_script in game.toml. Unmanaged consumers register the provider explicitly.

Arbitrary pip modules, full CPython compatibility and unrestricted ECS/physics access are not guaranteed. Managed runtime composition is available. From the SDK 0.4 development line, `zengy script typings` generates IDE stubs for the project's registered scripting API; see [Python generated modules](../../learn/scripting/python/generated-modules.md).

## See also

- [Using packages](../using-packages.md)
- [Scripting](../../learn/scripting/README.md)

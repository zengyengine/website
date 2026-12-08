# Python runtime

> **Availability:** Optional static scripting provider; compatible release publication is pending.

PocketPy implements a Python subset and supplies `zengy` bridge functions and IDE stubs. It is maintained at [zengyengine/scripting-python](https://github.com/zengyengine/scripting-python). No external CPython installation is required. The independent SDK does not import this package. Projects must explicitly compose the provider and register it with the scripting host.

Arbitrary pip modules, full CPython compatibility and unrestricted ECS/physics access are not guaranteed. Automatic runtime composition and copying of the package's IDE stubs through the CLI remain pending.

## See also

- [Using packages](../using-packages.md)
- [Scripting](../../learn/scripting/README.md)

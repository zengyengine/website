# Services

**Namespace:** `zengy.core.ServiceRegistry`

Services expose capability name, major version, provider ID, owner ID and pointer/size contract. Modules declare requirements/provisions; registry resolves providers and checks exclusive constraints. Prefer typed resources in static Zig code. Validate ABI and pointer size for native access; never retain an owner-revoked pointer. Module lifecycle handles ordered startup and reverse shutdown.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/service_registry.zig](https://github.com/zengyengine/zengy/blob/main/src/core/service_registry.zig)
- [src/core/module_registry.zig](https://github.com/zengyengine/zengy/blob/main/src/core/module_registry.zig)

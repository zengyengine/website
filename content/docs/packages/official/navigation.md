# Navigation

> **Availability:** Optional static package; v0.1.0 is published for SDK v0.3.0.

The [Navigation package](https://github.com/zengyengine/navigation) implements navigation and Recast/Detour integration. It depends on the optional Character module. A real Jolt CharacterVirtual consumer fixture verifies obstacle detours.

Install in a compatible managed project:

```sh
zengy add navigation
```

The resolver installs the matching Character dependency and the composer registers the selected module. Custom unmanaged Zig consumers integrate it explicitly. Consult the [released package](https://github.com/zengyengine/navigation/tree/v0.1.0) for actual bake settings, coordinate rules, capabilities and limitations.

## See also

- [Navigation API](../../reference/navigation.md)
- [Character controller](character.md)

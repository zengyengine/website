# Gameplay packages

The gameplay-tags, gameplay-attributes, and gameplay-interaction projects are independently maintained Zig packages. Check each repository for its current release, SDK compatibility, and build instructions before adding it to a game.

Declare only the packages your game uses in `build.zig.zon`. Compose their public modules explicitly from your game's build, passing one shared SDK dependency to each package factory. Register runtime modules through the public SDK API; the `ModuleRegistry` validates capabilities and lifecycle dependencies.

- [gameplay-tags](https://github.com/zengyengine/gameplay-tags)
- [gameplay-attributes](https://github.com/zengyengine/gameplay-attributes)
- [gameplay-interaction](https://github.com/zengyengine/gameplay-interaction)

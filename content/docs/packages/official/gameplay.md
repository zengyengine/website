# Gameplay packages

[Gameplay](https://github.com/zengyengine/gameplay) is an independently maintained Zig package with actions, interactions, smart objects, attributes and effects. It replaces the earlier gameplay-tags, gameplay-attributes and gameplay-interaction packages. Its algorithm modules depend on [Foundation](https://github.com/zengyengine/foundation) and run without a Zengy `App`; its optional `gameplay_plugin` module targets Zengy 0.4. It does not require Visual, Character or Navigation.

Gameplay is at version 0.1.0 and has no release tag yet, so pin the commit you fetch, together with the Foundation commit its README names. It is not part of the SDK 0.4 release repository set or its official integration tests; check its README for the Zengy revision it is tested against before adding it to a game.

Declare only the packages your game uses in `build.zig.zon` and wire their modules into your game's `build.zig` as the package README shows. The optional `gameplay_plugin` module is built against the Zengy revision pinned by the package, so your game must use that same SDK revision. Register its plugins through the public SDK API; the `ModuleRegistry` validates capabilities and lifecycle dependencies.

- [gameplay](https://github.com/zengyengine/gameplay)
- [foundation](https://github.com/zengyengine/foundation)

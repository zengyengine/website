# Examples

The engine repository and independent package repositories contain Zig Build examples. Run their documented `zig build` steps from the matching source checkout and with the required providers installed. Headless examples do not require a graphics device; desktop examples need the `desktop` SDK profile, SDL3 and, for 3D rendering, the wgpu-native SDK (see [Installation](../getting-started/installation.md)).

## Basics

- [Hello world](basics/hello-world.md)
- [Moving player](basics/moving-player.md)
- [Camera follow](basics/camera-follow.md)
- [Bouncing bodies](basics/bouncing-bodies.md)
- [Simple UI](basics/simple-ui.md)

## Gameplay

- [Spawning entities](gameplay/spawning-entities.md)
- [Player health](gameplay/player-health.md)
- [Interaction](gameplay/interaction.md)
- [Inventory](gameplay/inventory.md)
- [Navigation](gameplay/navigation.md)

## Rendering

- [PBR scene](rendering/pbr-scene.md)
- [Fog of war](rendering/fog-of-war.md)
- [Occlusion fade](rendering/occlusion-fade.md)

## Projects

- [First 2D game exercise](projects/first-2d-game.md)
- [Physics sandbox](projects/physics-sandbox.md)
- [Top-down game](projects/top-down-game.md)
- [Procedural world](projects/procedural-world.md)
- [RTS prototype](projects/rts-prototype.md)

The engine also ships two complete game projects with their own `build.zig`: a [2D platformer](https://github.com/zengyengine/zengy/tree/release/0.4/examples/platformer-2d) (`zig build run-platformer-2d`) and a [3D top-down survival game](https://github.com/zengyengine/zengy/tree/release/0.4/examples/topdown-3d) (`zig build run-topdown-3d -Dzengy-profile=desktop`).

A game can use the [Zig starter](../getting-started/first-game.md) as a consumer project. Examples are references and do not imply an example download command.

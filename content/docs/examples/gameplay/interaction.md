# Interaction

> **Availability:** SDK / desktop demo and exercise

Start with `zig build run-visual-camera -Dzengy-profile=desktop`, which picks with a camera world ray and feeds the top hit to game-owned interaction rules. `zengy.interaction.picking` provides the `Pickable3D` and `Interactable` components, `PickingService.pickTop`, and an `InteractionService` that keeps hover, selection and confirmation separate: `updateHover` (or `updateHoverCandidates` for proximity candidates ranked by `priority`) filters UI focus, range, layers and disabled targets, `selectHovered` selects, and `confirm` revalidates the target and returns an `InteractionIntent`. Set `require_line_of_sight` and register a check with `setLineOfSight` for physics-backed visibility; picking itself needs no physics package. A single-hit `PhysicsService.raycast` suits simple line-of-sight checks, `overlapSphere` finds nearby targets, and a `Sensor` collider emits `SensorEntered` / `SensorExited` events for trigger volumes. Check the selected backend's reported capabilities; the Jolt provider reports raycasts, overlaps and sensor events. The game owns prompt text (`prompt_id` is a stable game key) and validates the gameplay effect again when it applies the intent; emit a game-owned event rather than coupling the input system to every object type.

## See also

- [Readme](../README.md)

## Source reference

- [examples/visual-camera/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/visual-camera/main.zig)
- [src/interaction/picking/picking.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/interaction/picking/picking.zig)
- [src/renderer/camera/camera.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/camera/camera.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/physics/world/physics_world.zig)

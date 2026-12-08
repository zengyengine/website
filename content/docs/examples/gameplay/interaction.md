# Interaction

> **Availability:** SDK exercise

Create an interactable component and use a camera world ray or a distance check when the interact input is pressed. Validate target handles and layer masks. A single-hit Jolt raycast is suitable for simple line-of-sight interactions; trigger events are not currently exposed by Jolt. Emit a game-owned event rather than coupling the input system to every object type.

## See also

- [Readme](../README.md)

## Source reference

- [src/renderer/camera/camera.zig](https://github.com/zengyengine/zengy/blob/main/src/renderer/camera/camera.zig)
- [src/physics/world/physics_world.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/world/physics_world.zig)

# Character movement

Build a small character motor with available primitives.

Start with a capsule, locked rotation, a fixed-update velocity or impulse policy, and a downward raycast on a provider that supports it. Separate movement intent from physical state. A single ray is not a swept capsule: it cannot robustly resolve ledges, stairs, penetration or sliding. A production character controller needs additional query/controller capabilities or a specialized provider. No built-in `CharacterController` API is available.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/physics/components.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/components.zig)
- [src/physics/backend/interface.zig](https://github.com/zengyengine/zengy/blob/main/src/physics/backend/interface.zig)

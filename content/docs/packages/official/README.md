# Official packages

Official packages are independently versioned repositories in the [zengyengine organization](https://github.com/zengyengine). Declare a package only when your game needs it, using Zig's dependency manager and the release compatibility guidance published by that package.

Official and community packages use the same public extension contracts. No official repository is downloaded by a normal SDK build, and the SDK does not contain a package registry or compiled-in allowlist. The project chooses its package versions and composes the selected modules explicitly.

For SDK 0.4 the Character, Navigation, Physics Jolt, Python scripting, UI markup and Remote manifests are at version 0.2.0, and their READMEs state SDK 0.4.x support (0.1.0 targets SDK 0.3.x). Each also keeps a package-local `zengy.toml` whose `engine` field records the SDK compatibility: Navigation, Physics Jolt, Python scripting and UI markup declare the range `^0.4.0`, while Character and Remote currently declare the exact version `0.4.0`. The SDK does not read this file. Pin a published tag where one exists, such as Character `v0.2.0`, and otherwise an exact commit.

- [Character controller](character.md)
- [Navigation](navigation.md)
- [Physics Jolt](physics-jolt.md)
- [Python scripting](scripting-python.md)
- [UI markup](ui-markup.md)
- [Remote development](remote.md)
- [Gameplay packages](gameplay.md)

# Official packages

Official packages are independently versioned repositories in the [zengyengine organization](https://github.com/zengyengine). Declare a package only when your game needs it, using Zig's dependency manager and the release compatibility guidance published by that package.

Official and community packages use the same public extension contracts. No official repository is downloaded by a normal SDK build, and the SDK does not contain a package registry or compiled-in allowlist. The project chooses its package versions and composes the selected modules explicitly.

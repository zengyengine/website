# Scripting

The independent SDK candidate supplies a generic scripting host, not a built-in language interpreter. A project selects an optional language provider and registers it with the host. Providers may implement different languages without introducing language-specific branches into core engine code.

The generic runtime accepts an explicit `script_language` alongside `entry_script`. A project-owned static runtime composition can register the selected provider. A precompiled runtime does not automatically gain arbitrary Zig providers by downloading their source code.

Python is an optional PocketPy integration. The SDK does not require it. Its exposed bridge functions are smaller than the Zig SDK. Automatic CLI composition for static providers is pending; the migration's explicit maintainer integration build is for development and tests, not the default consumer build.

## See also

- [Generic scripting API](api.md) — descriptors, execution semantics, trust boundaries (SDK 0.4 development line)
- [Python generated modules](python/generated-modules.md)
- [Python runtime](../../packages/official/scripting-python.md)
- [Scripting runtimes](../../packages/creating/scripting-runtimes.md)

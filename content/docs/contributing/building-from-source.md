# Build from source

From the repository root, `zig build` builds the default headless profile and installs its artifacts in `zig-out/`. Build the native desktop artifacts with `zig build -Dzengy-profile=desktop -Doptimize=ReleaseSafe` after native setup (add `--search-prefix /opt/sdl3` on Linux when SDL3 is in a private prefix). `-Dwgpu-root=/absolute/sdk/path` selects a different wgpu-native SDK location (default `.deps/wgpu-native`); keep it at the pinned v27.0.4.1. A plain `zig build` still works without that SDK; visual targets are skipped. `zig build runtime` builds and installs only the optional generic `zengy-runtime` from `examples/runtimes/zengy-runtime/`, and `-Dsdk-only=true` exports the SDK modules without maintainer tools, examples, tests or runtime artifacts. `-Dofficial-integrations=true` is for maintainer integration tests only. Use `zig build --help` to inspect available steps/options for the selected build. Zengy 0.4 has no project-management CLI; games depend on the SDK through `build.zig.zon` instead of compiling the whole repository.

## See also

- [Readme](README.md)

## Source reference

- [build.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build.zig)
- [build/modules.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/modules.zig)
- [build/apps.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/apps.zig)

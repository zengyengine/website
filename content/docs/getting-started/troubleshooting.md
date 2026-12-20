# Troubleshooting

- **Zig rejects the SDK version:** install the toolchain required by the selected Zengy release, as recorded in its manifest (`minimum_zig_version`) and release notes. Zengy 0.4 requires Zig 0.17.1.
- **Zig cannot resolve a dependency:** check the URL, commit or path in `build.zig.zon`, network access, and the dependency hash. Use immutable refs for shared builds.
- **The SDK module is missing:** check that `build.zig` obtains the `zengy` dependency and adds `sdk.module("zengy")` under the `zengy` import name.
- **A desktop build cannot find SDL3:** on macOS run `brew install sdl3 pkg-config`; on Linux install the SDL3 development files so that `pkg-config sdl3` finds them. Windows x64 uses the SDK's pinned SDL3 DLL, which must sit beside the executable.
- **A build reports `wgpu-native SDK not found`:** a step that uses the wgpu graphics provider needs the pinned wgpu-native SDK. Install it with the engine's `python tools/wgpu/install_wgpu.py --output .deps/wgpu-native`, or pass `-Dwgpu-root=<absolute path>`.
- **A headless build tries to load graphics:** inspect the selected `zengy-profile` and the providers explicitly registered by the project.
- **A package factory cannot find a module:** declare its Zig dependency and pass the selected SDK and required dependency modules into its public build factory. See [Using packages](../packages/using-packages.md).
- **A native library fails to load:** confirm that the project distribution includes it at the path expected by the plugin configuration, that the ABI matches, and that its capabilities are available.

For 0.3 managed project errors, use the [archived CLI troubleshooting page](../0.3/cli/README.md).

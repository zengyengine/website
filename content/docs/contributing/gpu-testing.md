# GPU testing

Provision the native desktop SDK and a supported adapter. Run:

```sh
zig build test-wgpu-gpu -Dzengy-profile=desktop
zig build test-fog-of-war-gpu -Dzengy-profile=desktop
```

On a Linux CI runner, use a suitable SDL3 prefix and a software Vulkan driver or virtual display where supported (see the current CI workflow). `VK_ICD_FILENAMES` can select a lavapipe ICD; `SDL_VIDEODRIVER=offscreen` can support smoke runs, but not all platform/device combinations are equivalent. Separate true headless CPU tests, GPU tests with offscreen targets, and windowed tests. Record adapter/driver and examine validation messages.

## See also

- [Readme](README.md)

## Source reference

- [build/examples.zig](https://github.com/zengyengine/zengy/blob/main/build/examples.zig)
- [.github/workflows/ci.yml](https://github.com/zengyengine/zengy/blob/main/.github/workflows/ci.yml)
- [src/renderer/gpu/wgpu/tests/all_gpu_tests.zig](https://github.com/zengyengine/zengy/blob/main/src/renderer/gpu/wgpu/tests/all_gpu_tests.zig)

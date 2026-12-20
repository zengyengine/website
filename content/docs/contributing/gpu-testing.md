# GPU testing

Provision the native desktop SDK and a supported adapter. Run:

```sh
zig build test-wgpu-gpu -Dzengy-profile=desktop
zig build test-fog-of-war-gpu -Dzengy-profile=desktop
```

These tests skip when no adapter is found; set `ZENGY_REQUIRE_GPU=1` to make a missing adapter fail instead, and `ZENGY_WGPU_BACKEND` (`vulkan`, `dx12`, `metal` or `auto`) to force a backend. On a Linux runner without a GPU, the full validation workflow builds with `--search-prefix /opt/sdl3`, selects the lavapipe software Vulkan driver through `VK_ICD_FILENAMES`, and runs the tests under `xvfb-run` with `SDL_VIDEODRIVER=x11`, because wgpu needs a real native window surface rather than SDL's `offscreen` driver. Not all platform/device combinations are equivalent. Separate true headless CPU tests, GPU tests with offscreen targets, and windowed tests. Record adapter/driver and examine validation messages.

## See also

- [Readme](README.md)

## Source reference

- [build/examples.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/examples.zig)
- [.github/workflows/full-validation.yml](https://github.com/zengyengine/zengy/blob/release/0.4/.github/workflows/full-validation.yml)
- [src/renderer/gpu/wgpu/tests/all_gpu_tests.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/renderer/gpu/wgpu/tests/all_gpu_tests.zig)

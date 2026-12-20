# Development setup

Clone only when contributing or working against an unreleased SDK. Feature work targets the active integration branch (`release/0.4` for the 0.4 line; `main` is the reviewed stable line) from a focused `feat/*`, `fix/*`, `refac/*`, `perf/*`, `docs/*` or `chore/*` branch:

```sh
git clone https://github.com/zengyengine/zengy.git
cd zengy
git checkout release/0.4
git checkout -b feat/my-contribution
zig version
zig build test --summary all
```

Use the revision's pinned Zig 0.17.1 toolchain. Desktop builds require the pinned wgpu-native v27.0.4.1 SDK (SHA-256 verified, never committed):

```sh
python tools/wgpu/install_wgpu.py --output .deps/wgpu-native
```

Windows x64 SDL3 is fetched by the build through the pinned `sdl3_win64` dependency. On macOS install the system SDL3 (`brew install sdl3`). On Linux install SDL3 and its X11/Wayland, audio and Vulkan development libraries as the release workflow does; for a private SDL prefix pass `--search-prefix /opt/sdl3`. The Vulkan SDK is not required. Python 3.11 or newer runs the development tooling under `tools/` (`python tools/ci/ci.py doctor` checks Git, Zig and Python); `python tools/ci/ci.py install-hooks` installs optional pre-commit and pre-push hooks, and staged YAML checks need `python -m pip install -r tools/ci/requirements.txt`. An optional Linux container is available with `docker compose -f docker/ci/compose.yml run --rm headless`; it does not cover Windows, macOS or physical GPUs. Do not assume a build on one platform validates all others.

## See also

- [Readme](README.md)

## Source reference

- [build.zig.zon](https://github.com/zengyengine/zengy/blob/release/0.4/build.zig.zon)
- [build/modules.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/modules.zig)
- [.github/workflows/release.yml](https://github.com/zengyengine/zengy/blob/release/0.4/.github/workflows/release.yml)
- [tools/wgpu/install_wgpu.py](https://github.com/zengyengine/zengy/blob/release/0.4/tools/wgpu/install_wgpu.py)
- [tools/ci/ci.py](https://github.com/zengyengine/zengy/blob/release/0.4/tools/ci/ci.py)
- [CI.md](https://github.com/zengyengine/zengy/blob/release/0.4/CI.md)

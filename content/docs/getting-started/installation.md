# Install Zengy

## 1. Install Zig

This source revision declares minimum Zig **0.17.1** in `build.zig.zon`. Use the exact version supported by your selected Zengy release; do not assume a newer development snapshot is compatible. Obtain Zig from [ziglang.org/download](https://ziglang.org/download/) or the official release instructions. If the required version is not published there, stop and ask the release maintainer for the tested toolchain; do not substitute a version silently.

### Windows (x64)

Download the Windows x86_64 Zig archive, extract it to a stable directory such as `C:\Tools\zig`, and add the directory containing `zig.exe` to your user PATH using Windows Environment Variables. Open a new terminal.

### Linux (x64) and macOS (Apple silicon)

Download the archive for your operating system and CPU. Extract it into a directory of your choice, for example `$HOME/tools/zig`. Add the directory containing the executable to your shell configuration (`~/.bashrc` or `~/.zshrc` as appropriate):

```sh
export PATH="$HOME/tools/zig:$PATH"
```

Open a new shell and verify:

```sh
zig version
```

## 2. Install the CLI and runtime

### Quick install (recommended)

The installer scripts download the latest stable GitHub release bundle for your platform, verify its SHA-256 digest and size against `manifest.json`, and install it per user without administrator access.

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/zengyengine/zengy/main/tools/install.ps1 | iex
```

- Installs into `%LOCALAPPDATA%\Programs\Zengy\versions\<tag>` with a `current` junction and adds `current` to your user `PATH`.
- Repeat the command (or pass `-Action update`) to update; pass `uninstall` to remove marker-verified versions and the `PATH` entry.

**Linux (x86_64) and macOS (arm64):**

```sh
curl -fsSL https://raw.githubusercontent.com/zengyengine/zengy/main/tools/install.sh | bash
```

- Installs into `~/.local/share/zengy/versions/<tag>` with a `current` symlink and updates `~/.profile` plus your bash/zsh startup files.
- Repeat the command (or pass `update`) to update; pass `-s -- uninstall` to remove marker-verified versions and the `PATH` block.

Open a new terminal after installing or uninstalling. The installer scripts always fetch `releases/latest` and do not accept a version pin; to install a specific older release, use the manual archive steps below.

### Manual archive install

Open [Zengy releases](https://github.com/zengyengine/zengy/releases). Choose a release that matches this documentation and your platform. The inspected release workflow targets Windows x64 ZIP, Linux x64 TAR.GZ and macOS arm64 TAR.GZ; those are build targets, not proof that a matching release is currently published. If no compatible bundle exists, use the contributor source-build guide or wait for the maintainers to publish one.

Extract the **whole** archive, keeping `zengy`, `zengy-runtime`, SDL3/wgpu runtime libraries and the `sdk/` development-library directory together. Do not copy only the CLI binary. Add the extracted directory to PATH. On Windows the binaries have `.exe` extensions; on Unix ensure the executables have execute permission. For example:

```sh
export PATH="$HOME/tools/zengy:$PATH"
zengy doctor
```

On Windows, use `where.exe zengy` and `where.exe zig`; on Unix, use `command -v zengy` and `command -v zig` to check which binaries will run. `doctor` currently checks a sample module graph and ABI, not every external tool or driver.

## 3. Additional requirements

The installer and release bundles include the pinned SDL3 and wgpu-native runtime/development libraries, but they do **not** install Zig (`0.17.1` is required separately to build managed projects). Host graphics/audio/window libraries (such as the Vulkan loader/driver and SDL3 system dependencies) may still be required on Linux. The package installer uses Zig and, for some sources, Git, curl and tar. The optional embedded Python provider does not require CPython or pip. Do not install a separate graphics SDK merely to use a compatible binary bundle.

## 4. Create a project

```sh
zengy new my-game
cd my-game
zengy run
```

The executable is named `zengy`. `zeng` is a headless template name, not a CLI alias. Choose `zengy new my-game -T edge` for the desktop template.

## See also

- [First Game](first-game.md)
- [Troubleshooting](troubleshooting.md)
- [Building From Source](../contributing/building-from-source.md)

## Source reference

- [build.zig.zon](https://github.com/zengyengine/zengy/blob/main/build.zig.zon)
- [.github/workflows/release.yml](https://github.com/zengyengine/zengy/blob/main/.github/workflows/release.yml)
- [build/tools.zig](https://github.com/zengyengine/zengy/blob/main/build/tools.zig)

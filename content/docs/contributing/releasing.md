# Release and distribution

Candidate construction and publication are separate workflows. The Release candidate workflow (`release.yml`, run manually or on pull requests that change the release tooling) uses read-only permissions, resolves the version tag metadata and builds ReleaseSafe desktop artifacts. It stages a Windows x64 ZIP, a Linux x64 TAR.GZ and a macOS arm64 TAR.GZ with the optional `zengy-runtime`, its SDL3 and wgpu-native libraries and SDK files, `include/engine_extension.h`, the README and license notices; there is no CLI in 0.4. Each archive is extracted and smoke-tested with `tools/ci/distribution_smoke.py`, then the archive digests are sealed as release evidence. The manual Publish verified release workflow (`publish-release.yml`) takes an existing version tag, the full CI run and the candidate run, verifies them against the seal, and only when publication is explicitly authorized publishes the exact tested archives as a GitHub Release without rebuilding. Pull request candidate builds are not publishable.

Smoke-test extracted bundles, not only build-tree binaries. Verify executable names, toolchain, ABI match and a clean external Zig consumer before claiming release readiness. The manifest version is not a released version. Official packages are versioned and released from their own repositories; these cross-repository releases are separate operations and are not atomic, so record each package commit and hash and test it against the exact SDK candidate. Never move a published tag or replace published artifacts. CI success alone does not authorize publication. The maintainer runbook [RELEASING.md](https://github.com/zengyengine/zengy/blob/release/0.4/RELEASING.md) is maintained in the engine integration branch.

## See also

- [Readme](README.md)

## Source reference

- [.github/workflows/release.yml](https://github.com/zengyengine/zengy/blob/release/0.4/.github/workflows/release.yml)
- [tools/ci/resolve_release.py](https://github.com/zengyengine/zengy/blob/release/0.4/tools/ci/resolve_release.py)
- [.github/workflows/publish-release.yml](https://github.com/zengyengine/zengy/blob/release/0.4/.github/workflows/publish-release.yml)
- [tools/ci/release_artifacts.py](https://github.com/zengyengine/zengy/blob/release/0.4/tools/ci/release_artifacts.py)

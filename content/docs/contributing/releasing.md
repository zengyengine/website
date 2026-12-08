# Release and distribution

The release workflow resolves a version tag, builds ReleaseSafe artifacts and publishes GitHub Releases. It stages Windows x64 ZIP, Linux x64 TAR.GZ and macOS arm64 TAR.GZ with CLI, runtime, native libraries, header and license notices. Smoke-test extracted bundles, not only build-tree binaries. Verify executable names, toolchain, ABI match, clean project creation/run and clean package install before claiming release readiness. Publish only after authorized tagging/review. The manifest version is not a released version. The v0.3 release used one-time automation. For a later release, validate the exact SDK and package revisions, stage an unpublished registry candidate, publish the SDK and packages in dependency order, promote the catalog, and verify public installation and deployment. CI success alone does not authorize publication. The maintainer runbook RELEASING.md is maintained in the engine integration branch.

## See also

- [Readme](README.md)

## Source reference

- [.github/workflows/release.yml](https://github.com/zengyengine/zengy/blob/main/.github/workflows/release.yml)
- [tools/ci/resolve_release.py](https://github.com/zengyengine/zengy/blob/main/tools/ci/resolve_release.py)
- [build/tools.zig](https://github.com/zengyengine/zengy/blob/main/build/tools.zig)

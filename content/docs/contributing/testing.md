# Testing

Run the source suite in both optimization modes:

```sh
zig build test --summary all
zig build test -Doptimize=ReleaseSafe --summary all
python3 tools/ci/check_architecture.py --self-test
python3 tools/ci/check_architecture.py
```

For focused work, `zig build test-core`, `test-runtime`, `test-physics`, `test-ui`, `test-rendering`, `test-animation`, `test-audio`, `test-assets`, `test-abi`, `test-platform`, `test-scripting` and `test-serialization` run subsets of the same test graph; run the aggregate for shared contracts, cross-domain changes and release validation. `python tools/ci/ci.py quick` runs the common Debug/headless loop and `python tools/ci/ci.py changed` runs the targets affected by your changes (see `CI.md` for the other profiles); each profile writes `artifacts/ci-report.json`. Official package compatibility runs only on request with `zig build test-official-integrations -Dofficial-integrations=true`.

Add regression tests for bugs. Run real-provider tests separately from mock/reference tests. Use a clean external Zig consumer to validate SDK integration. Document OS, adapter, toolchain, commands, exit status and skipped checks. Test counts change; do not hard-code counts in public docs. Do not refresh golden files to hide a regression.

## See also

- [Readme](README.md)

## Source reference

- [build/tests.zig](https://github.com/zengyengine/zengy/blob/release/0.4/build/tests.zig)
- [.github/workflows/ci.yml](https://github.com/zengyengine/zengy/blob/release/0.4/.github/workflows/ci.yml)
- [tools/ci/validation_profiles.py](https://github.com/zengyengine/zengy/blob/release/0.4/tools/ci/validation_profiles.py)

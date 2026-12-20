# Testing

**Namespace:** `zengy.testing`, `zengy_testing`

`TestDriver` supports fixed-step scenario execution, TOML scenarios and injected input; `CaptureService` supports software/offscreen capture. GPU regression helpers measure image comparisons and invalid HDR values. Use headless for deterministic logic and real adapters for renderer output. A software screenshot is not evidence that the real GPU pipeline works.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/testing/testing_sdk.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/testing/testing_sdk.zig)
- [src/testing/test_driver.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/testing/test_driver.zig)
- [src/testing/render_regression.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/testing/render_regression.zig)

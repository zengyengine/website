# Diagnostics

**Namespace:** `zengy.core.Diagnostics`, `zengy.diagnostics`

Core diagnostics track the frame count and last frame duration and keep log messages in a bounded ring buffer. The logging namespace and development tools supply structured logs and optional profiling/inspection. GPU timings depend on timestamp support and arrive asynchronously. `FrameProfilerService.submission` exposes the latest renderer counts for visible objects, recorded draws, instanced batches and objects, and instance-buffer capacity. Measure using representative scenes and a fixed build mode; avoid logging in every entity loop.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/diagnostics.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/diagnostics.zig)
- [src/diagnostics/logging/log.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/diagnostics/logging/log.zig)
- [src/diagnostics/dev_tools.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/diagnostics/dev_tools.zig)

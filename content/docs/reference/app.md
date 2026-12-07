# Application

**Namespace:** `zengy.App`, `zengy.AppConfig`

`init(allocator, config) App`, `deinit()`, `registerComponent(T) !ComponentTypeId`, `addSystem(desc) !void`, `registerModule(module) !void`, `initialize() !void`, `tick(frame_dt: f64) !void`, `tickFixed() !void`, `run() !void`, `runRealtime(io) !void`, `quit()`, `shutdown()`. Configure `fixed_dt`, `max_frames` and parallel scheduling as required. Register modules and systems before initialization, stop at a safe boundary, and always deinitialize. Startup failure must be handled.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/main/src/core/app.zig)

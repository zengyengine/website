# Application

**Namespace:** `zengy.App`, `zengy.AppConfig`

`init(allocator, config) App`, `deinit()`, `registerComponent(T) !ComponentTypeId`, `addSystem(desc) !void`, `registerModule(module) !void`, `initialize() !void`, `tick(frame_dt: f64) !void`, `tickFixed() !void`, `run() !void`, `runRealtime(io) !void`, `quit()`, `shutdown()`, `tryShutdown() !void`. Configure `fixed_dt`, `max_frames` and parallel scheduling as required. Register modules and systems before initialization, stop at a safe boundary, and always deinitialize. Startup failure must be handled.

Lifecycle calls are refused from inside app callbacks, including event subscribers while `EventBus.drain` dispatches: `initialize`, `tick`, `tickFixed`, `runSchedule` and `tryShutdown` return `error.AppExecutionInProgress` (or a reentrancy error), `shutdown` logs the refusal and keeps the app running, and `deinit` logs and leaves the app intact. Call them again after the callback returns.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)

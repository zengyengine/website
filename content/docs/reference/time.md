# Time and clocks

**Namespace:** `zengy.core.time`

`ClockRegistry.getOrCreate(name) !*Clock`, `get(name) ?*Clock`, `remove(name) bool`. Clocks support independent scaling and pause. `Timer.init(duration_s,mode)`, `tick(dt)`, `finished`, `justFinished`, `timesFinishedThisTick`, `fraction`, `reset`; `Stopwatch.tick/reset`. `SystemContext` provides frame/fixed deltas and interpolation alpha. Time values use seconds.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/time.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/time.zig)
- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/scheduler.zig)

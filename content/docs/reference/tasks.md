# Async tasks

**Namespace:** `zengy.tasks`, `zengy.TaskPool`

`TaskPool.init(allocator, io, config) !TaskPool`, `startWorkers`, `submit`, `submitOwned`, `createGroup`, `cancelGroup`, `cancelAndWaitGroup`, `tryCancelAndWaitGroup`, `waitIdle`, `runOne`, `runPending`, `shutdown`, `deinit`, `tryDeinit`. Compute/I/O classes, priorities, cancellation tokens and typed handles are available. Worker inputs must be owned/immutable; publish world mutations on the host. Cancellation is cooperative; join a group before freeing captured data. Avoid deadlock by not waiting on yourself: `tryCancelAndWaitGroup` from a task in that group and `tryDeinit` from one of the pool's callbacks return `error.TaskPoolSelfWait`, while `cancelAndWaitGroup` then only cancels and `deinit` logs and refuses. `createGroup` retires a group slot whose generation is exhausted and uses another slot, so old group IDs never alias new ones.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/tasks.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/tasks.zig)

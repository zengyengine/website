# Async tasks

**Namespace:** `zengy.tasks`, `zengy.TaskPool`

`TaskPool.init(allocator, io, config) !TaskPool`, `startWorkers`, `submit`, `submitOwned`, `createGroup`, `cancelGroup`, `cancelAndWaitGroup`, `waitIdle`, `runOne`, `runPending`, `shutdown`, `deinit`. Compute/I/O classes, priorities, cancellation tokens and typed handles are available. Worker inputs must be owned/immutable; publish world mutations on the host. Cancellation is cooperative; join a group before freeing captured data. Avoid deadlock by not waiting on yourself.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/tasks.zig](https://github.com/zengyengine/zengy/blob/main/src/core/tasks.zig)

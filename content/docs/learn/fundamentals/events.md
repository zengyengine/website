# Events

Communicate a gameplay occurrence without directly coupling systems.

Use `EventBus` for named queued events (`EventEnvelope`), and `ObserverRegistry` for typed immediate notifications. `CommandBuffer.emit` queues an event along with deferred world changes. A listener registers with an owner ID and must be revoked at teardown (`unsubscribeByOwner`). The bus is bounded and has an overflow policy; do not assume it is an unbounded reliable log. A typed `MessageQueue(T)` is another option for buffered messages with independent readers. For example, publish a player-damaged event, then have UI and audio consume it independently. A callback that `drain()` is dispatching must not drive the app lifecycle: `initialize`, `tick`, `tickFixed`, `runSchedule` and `tryShutdown` return `error.AppExecutionInProgress` from inside it, and `deinit` is refused. Set a flag and act on it after the drain returns.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/events.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/events.zig)
- [src/core/commands.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/commands.zig)
- [src/core/observers.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/observers.zig)

# Event bus

**Namespace:** `zengy.core.EventBus`, `EventEnvelope`

`subscribe(owner_id,event_name,callback,user_data) !SubscriptionId` (`"*"` matches every event), `unsubscribe(id)`, `unsubscribeByOwner(owner_id)`, `post(envelope) !void`, `drain() usize`, `isDraining()`, `pendingCount()`, `subscriptionCount()`. Bounded queue with `drop_newest` or `drop_oldest` overflow policy; events can be prepared/committed/discarded by transactional paths. `post` copies the envelope's name and payload; the envelope passed to a callback is only valid during that call. Owner association matters for teardown. Prefer scheduler-managed event posting in parallel systems.

While `drain` dispatches, a nested `drain` returns `0` and unsubscriptions are deferred until the outer drain finishes. App lifecycle calls (`initialize`, `tick`, `tickFixed`, `runSchedule`, `tryShutdown`) made from a subscriber return `error.AppExecutionInProgress`; `shutdown` and `deinit` log the refusal and do nothing.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/events.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/events.zig)

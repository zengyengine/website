# Observers and messages

**Namespace:** `zengy.core.ObserverRegistry`, `MessageQueue(T)`

Typed observers register, trigger and unsubscribe; observer contexts allow safe query/command access under the runtime contract. `triggerObserver` is available on SystemContext. Message queues support independent readers, overflow policies and reader start semantics. Distinguish immediate observer delivery from queued events and message retention. Revoke callbacks on owner teardown.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/observers.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/observers.zig)

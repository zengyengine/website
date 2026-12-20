# Sub-apps

**Namespace:** `zengy.core.SubApp`, `SubAppId`, `SubAppOptions`, `SubAppRunMode`, `SubAppSyncPolicy`

A `SubApp` is an isolated child container owned by a parent `App`, with its own world, resources, scheduler, command buffer, event bus, observers and diagnostics. Children share nothing implicitly and cannot create children of their own.

`App.createSubApp(SubAppOptions) !SubAppId`, `subApp(id) ?*SubApp`, `setSubAppExtractor(id,extractor)`, `extractSubApp(id)`, `tickSubApp(id,frame_dt)`, `removeSubApp(id)`. Add systems with `SubApp.addSystem` or `addTypedSystem`; the child's `startup` runs on its first tick. `SubAppId` is generational, so a removed child's ID stays stale.

- **Run modes:** a `.manual` child runs only when the host calls `tickSubApp`. A `.fixed_with_parent` child is ticked once per parent fixed step, after that step's `.fixed_update` systems, with the parent's fixed delta; `tickSubApp` on it returns `error.SubAppRunModeMismatch`. The run mode cannot change after creation.
- **Extraction:** an `Extractor` receives a read-only `ParentView` of the parent world and writes into a staging `CommandBuffer`, which the child applies only if the extractor succeeds.
- **Shared data:** `createSharedMetadata(bytes)`, `attachSharedMetadata`, `detachSharedMetadata` and `removeSharedMetadata` share read-only parent-owned bytes, read with `SubApp.sharedMetadata(id)`. `leaseResourceToSubApp(child,T,policy)` gives the child its own copy of a plain resource `T`, refreshed by every extract: `.read_only_snapshot` never publishes child writes, while `.handoff` publishes the copy back after each successful child tick. `releaseSubAppLease` ends a lease. While a lease lives, `App.removeResource(T)` returns `error.ResourceLeasedToSubApp` and `tryShutdown` returns `error.SubAppLeaseHeld`.
- **Transactional ticks:** `SubAppOptions.transactional` (off by default) captures the child's world and scheduler cursors before every tick and restores them when the tick fails. The capture copies the whole child world on every tick.
- **Nesting and lifetime:** a run never starts while another child is running or extracting: `tick`, `tickFixed`, `tickSubApp` and `extractSubApp` return `error.SubAppBusy`. A plugin's children are destroyed when the plugin stops or rolls back; a child that is running at that point is destroyed when its tick or the parent frame ends.

## See also

- [Application](app.md)
- [Resources](resources.md)
- [Readme](README.md)

## Source reference

- [src/core/sub_app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/sub_app.zig)
- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)

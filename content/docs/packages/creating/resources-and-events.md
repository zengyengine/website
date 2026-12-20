# Resources and events

Expose services while cleaning up owned registrations.

Use typed resources and named or typed events. Register subscriptions with the current plugin owner ID; use `app.registerPluginCleanup(context, callback)` for custom registrations that need revocation. Context must remain valid through `stop`. Do not delete shared entities or resources just because a plugin is stopping. Schemas and migrations can be registered via `registerPluginSchema` / `registerPluginMigration`.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)
- [src/core/events.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/events.zig)
- [src/core/resources.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/resources.zig)

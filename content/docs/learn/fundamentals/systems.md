# Systems

Apply behavior to all relevant entities every update.

```zig
const zengy = @import("zengy");
const Position = struct { x: f32 = 0 };
const Speed = struct { value: f32 = 100 };
fn move(ctx: *zengy.SystemContext) !void {
    var query = try ctx.query(.{ .write = .{Position}, .read = .{Speed} });
    defer query.deinit();
    while (query.next()) |row| {
        row.write(Position).x += row.read(Speed).value * ctx.deltaSeconds();
    }
}
```
Register the two types, then `try app.addSystem(.{ .name = "game.move", .stage = .update, .run = move });` before initialization. Use `.fixed_update` for simulation and declare canonical access keys when enabling parallel scheduling. A system is not required to belong to a plugin.

A typed system declares its data in its signature instead, and the scheduler derives its reads and writes from it:

```zig
const sp = zengy.core.system_params;
fn moveTyped(time: sp.Res(zengy.core.Time), query: *sp.Query(.{ .write = .{Position}, .read = .{Speed} })) !void {
    while (query.next()) |row| {
        row.write(Position).x += row.read(Speed).value * time.get().delta_s;
    }
}
// try app.addTypedSystem(.{ .name = "game.move", .stage = .update }, moveTyped);
```

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/scheduler.zig)
- [src/core/system_params.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/system_params.zig)
- [src/core/world.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/world.zig)
- [examples/headless-ecs/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/headless-ecs/main.zig)

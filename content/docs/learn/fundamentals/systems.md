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

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/main/src/core/scheduler.zig)
- [src/core/world.zig](https://github.com/zengyengine/zengy/blob/main/src/core/world.zig)
- [examples/headless-ecs/main.zig](https://github.com/zengyengine/zengy/blob/main/examples/headless-ecs/main.zig)

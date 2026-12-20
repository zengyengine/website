# States

Keep menu, gameplay and pause behavior separate.

The state subsystem supports transition guards, enter/exit/transition callbacks, substates and computed conditions. A state machine can gate a gameplay system while leaving UI active. Use a state enum and `registerState`, `inState`, `addOnEnterSystem` and `addOnExitSystem` in the state module. Bootstrap profiles register the module (`state.module()`, which provides the `engine.state/1` capability); register it yourself only in an `App` you compose without them. The `zengy` namespace does not re-export these helpers, so `zengy.state` does not exist: add the SDK's `state` module to your game in `build.zig` (`game.addImport("state", sdk.module("zengy").import_table.get("state").?)`, as the template does for `audio`) and import it:

```zig
const state = @import("state");
const GameState = enum { menu, playing, paused };

try app.registerModule(state.module()); // only without a bootstrap profile
try state.registerState(&app, GameState, .menu);
try state.addOnEnterSystem(&app, GameState, .playing, "game.enter_playing", enterPlaying);
try app.addSystem(.{ .name = "game.update", .stage = .update, .run = update, .run_if = state.inState(GameState, .playing) });
// Later, from a system: ctx.resources.get(state.StateMachine(GameState)).?.set(.paused);
```

Consult the in-repository state tests for advanced composition. Avoid treating pause as a shutdown.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/state/state.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/state/state.zig)
- [src/core/state/tests/state_tests.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/state/tests/state_tests.zig)
- [src/zengy.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/zengy.zig)

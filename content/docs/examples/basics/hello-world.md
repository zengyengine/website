# Hello world

Start from the [Zig game template](../../getting-started/first-game.md) or create a Zig project with `zig init`. Add the Zengy SDK dependency in `build.zig.zon`, import its public module from `build.zig`, and write your game entry point in `src/main.zig`.

Run the headless starter with:

```sh
zig build run
```

For desktop rendering, explicitly add the required provider packages and follow their platform setup instructions. See the engine repository's examples for current visual build steps.

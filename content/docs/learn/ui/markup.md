# Markup

Describe a simple interface declaratively.

Markup comes from the optional [UI markup package](../../packages/official/ui-markup.md). Save an example as `menu.ui` and parse it with `ui_markup.parseIntoTree(allocator, source, tree)`. With the manifest-driven `zengy-runtime`, set `[game].ui = "menu.ui"` in `game.toml` and have your runtime composition's `loadUi` call the package; the default composition has no UI frontend and fails with `error.MissingUiFrontend`.

```xml
<ui-document>
  <panel id="menu">
    <label text="My Game" />
    <button id="play" action="game.play" text="Play" />
  </panel>
</ui-document>
```
The frontend parses a small HTML-like subset into UiTree. Supported basic attributes include `id`, `text`, `action`. It is not browser HTML/CSS/JavaScript. Advanced aliases may become generic nodes rather than specialized widgets. Use the runtime UI example for working interaction patterns.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [ui-markup: src/ui_markup.zig](https://github.com/zengyengine/ui-markup/blob/main/src/ui_markup.zig)
- [examples/runtimes/zengy-runtime/src/main.zig](https://github.com/zengyengine/zengy/blob/release/0.4/examples/runtimes/zengy-runtime/src/main.zig)

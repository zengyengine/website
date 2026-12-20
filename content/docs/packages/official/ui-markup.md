# UI markup

> **Availability:** Optional static UI frontend; v0.2.0 targets SDK 0.4.x; v0.1.0 targets SDK 0.3.x.

The [UI markup package](https://github.com/zengyengine/ui-markup) translates a small HTML-like markup vocabulary into the engine's UiTree. It is not a web browser or complete CSS parser. Use the external module's `parseIntoTree(allocator, source, tree)` function (or `parseIntoRuntime` with runtime hooks), rather than a built-in SDK markup namespace. The package's `createZengyModule` factory builds the `ui_markup` module against the project's SDK `ui_core` module.

A project-owned runtime composition can select the frontend for a UI document. The engine's UI core and widgets remain available without this package.

## See also

- [Using packages](../using-packages.md)

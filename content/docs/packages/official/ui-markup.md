# UI markup

> **Availability:** Optional static UI frontend; compatible release publication is pending.

The [UI markup package](https://github.com/zengyengine/ui-markup) translates a small HTML-like markup vocabulary into the engine's UiTree. It is not a web browser or complete CSS parser. Use the external module's `parseIntoTree` function, rather than a built-in SDK markup namespace.

A project-owned runtime composition can select the frontend for a UI document. The engine's UI core and widgets remain available without this package.

## See also

- [Using packages](../using-packages.md)

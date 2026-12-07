# Dependencies

Compose packages without duplicating lifecycle graphs.

Declare `pub const dependencies = .{ OtherPlugin };` on a plugin type. `app.ensurePlugin` preserves previously selected configuration. Package dependencies are resolved by Zig, not the plugin lifecycle. Use capability requirements when implementing modules and verify the resulting order. Do not rely on registration order alone for inter-system ordering.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/main/src/core/app.zig)
- [src/core/module_registry.zig](https://github.com/zengyengine/zengy/blob/main/src/core/module_registry.zig)

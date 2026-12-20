# Configuration

Provide typed settings without global mutable defaults.

A configurable plugin defines `Config`, `Config.eql(a,b) bool`, and `build(app, config) !void`. Use `app.addPluginWithConfig` at the consumer. Equal duplicate configs are idempotent; conflicting ones fail. Store runtime configuration in a resource. Avoid comparing padding bytes or pointers as configuration equality; compare semantic fields.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)

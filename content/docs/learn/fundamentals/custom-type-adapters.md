# Custom type adapters

Give a type its own representation when its fields cannot describe it. A colour stored as three numbers can be saved as a `#rrggbb` string, for example, and the type still behaves like any other reflected value.

```zig
const std = @import("std");
const zengy = @import("zengy");

const ReflectValue = zengy.core.ReflectValue;
const native = zengy.core.reflection.native;

pub const Rgb = struct {
    r: u8 = 0,
    g: u8 = 0,
    b: u8 = 0,

    pub const reflection_adapter = struct {
        pub fn encode(allocator: std.mem.Allocator, value: Rgb) std.mem.Allocator.Error!ReflectValue {
            return .{ .string = try std.fmt.allocPrint(allocator, "#{x:0>2}{x:0>2}{x:0>2}", .{ value.r, value.g, value.b }) };
        }

        pub fn decode(value: *const ReflectValue) native.ConvertError!Rgb {
            const text = switch (value.*) {
                .string => |s| s,
                else => return error.TypeMismatch,
            };
            if (text.len != 7 or text[0] != '#') return error.AdapterRejected;
            return .{
                .r = std.fmt.parseInt(u8, text[1..3], 16) catch return error.AdapterRejected,
                .g = std.fmt.parseInt(u8, text[3..5], 16) catch return error.AdapterRejected,
                .b = std.fmt.parseInt(u8, text[5..7], 16) catch return error.AdapterRejected,
            };
        }
    };
};

pub const Palette = struct {
    pub const reflection = .{ .namespace = "game", .name = "Palette", .version = 1 };
    primary: Rgb = .{ .r = 255, .g = 136 },
    accent: ?Rgb = null,
};
```

`Palette` now serializes like any other reflected type, and `primary` is stored as `"#ff8800"`:

```zig
const saved = try zengy.core.reflection.codec.encodeTyped(Palette, allocator, palette, .{});
defer allocator.free(saved);
const loaded = try zengy.core.reflection.codec.decodeTyped(Palette, allocator, saved, .{});
```

## Adapter contract

- `reflection_adapter` must declare both `encode` and `decode`. Otherwise the reflection of the type is a compile error.
- `encode` returns a tree owned by the caller and fails only with allocation errors. It must not do I/O or change other state.
- `decode` validates its input. Return `error.AdapterRejected` for a value the type cannot represent, so bad data fails the conversion instead of producing a half-valid value. Put every bound inside `decode`, because `validate` does not walk into an adapter.
- The adapted type is a leaf. Paths do not reach inside it, so a patch replaces the whole value through `decode`. A patch with a rejected value fails without changing the base value.

The contract is exercised by the test `explicit type adapters own the representation of their type` in `src/core/tests/reflection_native_tests.zig`.

## See also

- [Game development fundamentals](README.md)
- [Reflection and schemas](../../reference/reflection.md)

## Source reference

- [src/core/reflection/native.zig](https://github.com/zengyengine/zengy/blob/main/src/core/reflection/native.zig)
- [src/core/tests/reflection_native_tests.zig](https://github.com/zengyengine/zengy/blob/main/src/core/tests/reflection_native_tests.zig)

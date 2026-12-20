# Curves and easing

Create smooth movement and transitions.

```zig
const t = zengy.curves.ease(.ease_in_out, 0.5);
const x = zengy.curves.lerp(0, 100, t);
_ = x;
```
Use cubic Bezier or Catmull-Rom sampling for more complex paths. Curves are CPU math; a system must apply them to a camera, UI property or entity transform. Keep normalized progress separate from elapsed seconds.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/core/curves.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/curves.zig)

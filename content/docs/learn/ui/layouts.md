# Layouts

Arrange controls with rows, columns and spacing.

`UiStyle` exposes direction, padding, gap, alignment, justify, size constraints, relative/absolute positioning and clipping. Begin with a column panel for menus; use rows for horizontal button groups. When a minimum size is larger than the maximum or the space available, the minimum wins. Call `layoutTree` with viewport dimensions in a standalone UI test. Avoid fixed pixel layouts where resizing is expected.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)

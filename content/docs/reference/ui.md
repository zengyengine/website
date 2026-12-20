# UI Core Reference (`ui_core`)

Zengy provides a syntax-agnostic, headless-first retained UI framework under `src/ui/` (`@import("zengy").ui.core` or `@import("ui_core")`).

## Core Architecture

- **Retained Tree (`UiTree`)**: Manages generational `UiNodeId` handles, flex/grid/radial layout (when a style minimum exceeds its maximum or the available space, the minimum wins, as in CSS), dirty-flag invalidation (`DirtyFlags`), pointer hit-testing with `PointerEvents` and accumulated `UiTransform2D`, modal focus scopes, and `DrawCommand` emission.
- **Unified Runtime (`ui_core.runtime.UiRuntime`)**: Coordinates `UiTree`, `EventRouter`, `BehaviorHost`, `BindingStore`, `TransitionManager`, `UiRouter`, and `ToastQueue` in a single `step(realtime_dt, game_dt, ...)` and `paint(frame_allocator, out_cmds)` lifecycle.
- **Extensible Behaviors (`ui_core.behavior`)**: `BehaviorDescriptor(State)` and `BehaviorHost` allow external custom components without modifying closed core enums.
- **Ordered Event Routing (`ui_core.event_router`)**: `EventRouter` dispatches `UiEvent` through `.capture` -> `.target` -> `.bubble` phases with `stopPropagation()` and `preventDefault()`.
- **General Drawing (`ui_core.canvas`)**: `UiCanvas` provides `save`/`restore`, transforms, clips, circles, arcs, and quadratic Bézier curves over `DrawCommand`.
- **Styling, Fonts & Materials**:
  - `ui_core.theme.UiTheme`: semantic design tokens (`dark()`, `light()`, `highContrast()`) and `resolveStyle`.
  - `ui_core.fonts.FontRegistry`: generational `FontHandle` registry and pixel-size scaling.
  - `ui_core.material.MaterialRegistry`: generational `UiMaterialHandle` registry with `ImageFit` (`stretch`, `contain`, `cover`, `center`).
- **Surfaces & Accessibility**:
  - `ui_core.surface.UiSurfaceRegistry`: `screen`, `camera_viewport`, `offscreen`, and `world_planar` surfaces with `mapPlanarUvToLocal`.
  - `ui_core.accessibility`: `SemanticRole`, `SemanticNode`, and `buildSemanticSnapshot`.
- **Interactive Subsystems**: `binding` (`BindingStore`, `VirtualGridWindow`), `drag_drop` (`DragDropState`), `focus` (`FocusStack`, `TooltipState`, `navigateDirectional`, `inputConsumed`), `transitions` (`TransitionManager`, `SpringSpec`), `router` (`UiRouter`, `ToastQueue`), `localization` (`LocalizationTable`), `template` (`ComponentRegistry`, `ComponentTemplate`), `rich_text`, `world_anchor`, and `test_harness` (`UiTestHarness`).
- **Composition bridge (`zengy.ui_composition`)**: `Bridge` registers declarative component templates whose props are read from reflected composition values; `register` and `mount` create UI, `refresh` follows the source revision, `dropSource` detaches the source before it is deinitialized, and `unmount` removes the UI.

## Optional Frontends

- **`ui_widgets` / `ui_plume`**: First-party widget and theme libraries built on top of `ui_core`; optional for games.
- **`ui_markup` ([ui-markup package](../packages/official/ui-markup.md))**: Optional external XML/HTML-like frontend that lowers into `UiTree` nodes; it is not part of the SDK facade.

## Source reference

- [src/ui/ui_core.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/ui_core.zig)
- [src/ui/composition_bridge.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/ui/composition_bridge.zig)

# Scheduler

**Namespace:** `zengy.core.scheduler`

`SystemDescriptor` carries `name`, `stage`, `run`, order constraints, access declarations and run conditions. `SystemSet(id)` defines a stable set. Use `.update`, `.fixed_update` or `.render_extract` as appropriate. Canonical access keys via `zengy.core.access.components/resources` avoid accidental conflicts; parallel jobs require correct metadata. `disableSystem`, `replaceSystemCallback`, `replaceSystem`, `removeSystem` are application-level controls before initialization. Removing a referenced system can invalidate the schedule.

Custom schedules: `App.registerSchedule(desc)` takes a `ScheduleDescriptor` (`name`, `execution`, `domain`) and returns a `ScheduleId`, and `App.addSystemToSchedule(id, desc)` adds systems to it (their `stage` is ignored). A `.manual` schedule runs only through `App.runSchedule(id, ScheduleRunOptions)`; an `.automatic` schedule runs from `tick`/`tickFixed` once it is placed with `insertScheduleBefore` or `insertScheduleAfter` relative to a stage (`scheduler.stageId(.update)`) or another automatic schedule, and a `.fixed` domain schedule runs once per fixed tick. `removeSchedule` and `removeScheduleEdge` undo registration and ordering.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/core/scheduler.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/scheduler.zig)
- [src/core/app.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/app.zig)
- [src/core/access.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/core/access.zig)

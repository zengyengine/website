# Testing packages

Validate behavior and lifecycle independently of the engine repository.

Use `zengy plugin test <directory>` or the package's Zig test target. Test normal use, duplicate/conflicting config, missing dependencies, build/start rollback, owner cleanup and headless mode where supported. For physics, use a real target solver in addition to mock/reference tests. For shaders, add a GPU pixel regression on a real adapter. Test a separate consumer using the published artifact and exact toolchain.

## See also

- [Readme](README.md)
- [Using Packages](../using-packages.md)

## Source reference

- [tools/cli/plugin_commands.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/plugin_commands.zig)
- [src/core/tests/scheduler_plugin_tests.zig](https://github.com/zengyengine/zengy/blob/main/src/core/tests/scheduler_plugin_tests.zig)
- [examples/plugins/fog-of-war/gpu_test.zig](https://github.com/zengyengine/zengy/blob/main/examples/plugins/fog-of-war/gpu_test.zig)

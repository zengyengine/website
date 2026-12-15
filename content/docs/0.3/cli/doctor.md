# zengy doctor

```sh
zig version
zengy doctor
```
`doctor` initializes a diagnostic composition and reports engine ABI version, app state, module resolution, service count and status. It is not yet a comprehensive environment checker: verify the runtime bundle, Zig on PATH, GPU driver and any package prerequisites separately. A success here does not prove a particular desktop or physics scene runs.

## See also

- [Readme](README.md)

## Source reference

- [tools/cli/main.zig](https://github.com/zengyengine/zengy/blob/main/tools/cli/main.zig)

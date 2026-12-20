# Audio assets

Load supported sound data from a file or bytes.

`loadFromFile(io, path)` and `loadFromBytes(bytes, format)` return `AudioSourceHandle`. Handle missing files and unsupported codecs. SDL3 and zaudio providers have different decode support; consult their implementations. Source handles are distinct from playback handles. Avoid loading the same effect every frame.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/audio/audio.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/audio.zig)
- [src/audio/backends/sdl3/audio_sdl3.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/backends/sdl3/audio_sdl3.zig)
- [src/audio/backends/zaudio/audio_zaudio.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/backends/zaudio/audio_zaudio.zig)

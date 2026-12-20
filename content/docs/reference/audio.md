# Audio

**Namespace:** `zengy.audio.core` (desktop), `zengy.audio` (headless)

`AudioService.loadFromBytes(bytes,format)`, `loadFromFile(io,path)`, `play(source,settings)`, `stop`, `setVolume`, `setMasterVolume`, `setPaused`, `setSpeed`, `setPan`, `isFinished`, `collectFinished`, `unloadSource`. Source/playback handles have generations; `PlaybackSettings`, `AudioPlayer`, `SpatialListener` support ECS playback. Codec and pan/speed/spatial support is provider-dependent.

## See also

- [Readme](README.md)
- [Zig Projects](../getting-started/zig-projects.md)

## Source reference

- [src/audio/audio.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/audio.zig)
- [src/audio/backends/zaudio/audio_zaudio.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/backends/zaudio/audio_zaudio.zig)

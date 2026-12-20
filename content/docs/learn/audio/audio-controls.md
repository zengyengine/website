# Audio controls

Control volume, pitch/speed and spatial playback.

`AudioService` exposes `setMasterVolume`, `setVolume`, `setPaused`, `setSpeed`, `setPan`, `stop` and `isFinished`. `AudioPlayer` supports ECS-managed playback and `SpatialListener` provides listener position and right vector. Spatial response and optional controls depend on provider support. Clamp game settings sensibly and provide a mute option.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/audio/audio.zig](https://github.com/zengyengine/zengy/blob/release/0.4/src/audio/audio.zig)

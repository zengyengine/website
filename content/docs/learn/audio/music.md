# Music

Play looping background audio.

Use `AudioService.play` with `PlaybackSettings`, setting loop mode as defined by `PlaybackMode`, and retain the returned handle. Set volume or pause on scene transitions. Codec support depends on the selected provider; the visual-audio example uses real sample files and a fallback WAV. Do not assume streaming or a full audio mixer graph is implemented.

## See also

- [Readme](README.md)
- [Zig Projects](../../getting-started/zig-projects.md)

## Source reference

- [src/audio/audio.zig](https://github.com/zengyengine/zengy/blob/main/src/audio/audio.zig)
- [examples/visual-audio/main.zig](https://github.com/zengyengine/zengy/blob/main/examples/visual-audio/main.zig)

# First 2D game exercise

This page is a small gameplay exercise for a game that has already composed a compatible Python scripting provider and exposed the functions used below. The script API is provider-specific; verify it against the selected provider's documentation before using it.

The sample demonstrates movement, collecting a target, and a score counter. Keep the script in your game project and run it through the game target defined by your own `build.zig`; the SDK does not provide a script runner command.

```python
import zengy
from zengy import Key

x = 100.0
y = 100.0
target_x = 500.0
target_y = 300.0
score = 0

def update(dt):
    global x, y, target_x, target_y, score
    step = 220.0 * float(dt)
    if zengy.input.is_key_down(Key.W):
        y -= step
    if zengy.input.is_key_down(Key.S):
        y += step
    if zengy.input.is_key_down(Key.A):
        x -= step
    if zengy.input.is_key_down(Key.D):
        x += step
    x = max(0.0, min(x, 1248.0))
    y = max(0.0, min(y, 688.0))
    if abs(x - target_x) < 32 and abs(y - target_y) < 32:
        score += 1
        zengy.log("Score: " + str(score))
        target_x = 100.0 + float((score * 137) % 1000)
        target_y = 100.0 + float((score * 73) % 500)
    zengy.draw_rect(x, y, 32, 32, 0.2, 0.5, 1.0, 1.0)
    zengy.draw_rect(target_x, target_y, 32, 32, 0.3, 0.9, 0.4, 1.0)
```

The engine's `visual-python` example renders the rectangles that scripts queue with `draw_rect`. From an engine checkout with the wgpu-native SDK installed, run it with `zig build run-visual-python -Dzengy-profile=desktop -Dofficial-integrations=true`.

## See also

- [Python input](../../learn/scripting/python/input.md)
- [Python drawing](../../learn/scripting/python/drawing.md)

## Source reference

- [examples/visual-python](https://github.com/zengyengine/zengy/tree/release/0.4/examples/visual-python)
- [scripting-python/src/stubs](https://github.com/zengyengine/scripting-python/tree/main/src/stubs)

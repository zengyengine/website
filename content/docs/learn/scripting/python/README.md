# Python scripting provider

The optional PocketPy provider implements a supported subset of Python. It is a separate package; Zig projects do not need it. Check the [provider README](https://github.com/zengyengine/scripting-python) for supported SDK revisions, build and runtime composition, language APIs, and editor tooling.

The pages below describe the provider's current scripting API. Confirm that each API is available in the provider revision selected by your game.

## Contents

- [First script](first-script.md) — Provider-specific entry points
- [Lifecycle](lifecycle.md) — Optional callbacks
- [Input](input.md) — Keyboard and pointer API
- [Entities](entities.md) — Create and validate handles
- [Events](events.md) — Send events and subscribe to registry events
- [Drawing](drawing.md) — Draw rectangles
- [API reference](api-reference.md) — Supported functions and registry namespaces
- [Generated stubs](generated-modules.md) — Optional provider-owned editor files

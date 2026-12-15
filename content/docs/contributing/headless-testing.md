# Headless testing

Use the project's headless Zig Build steps for simulation and lifecycle tests. In the engine checkout, examples include `zig build run-headless`, `zig build test-physics-scenes`, and `zig build test-gameplay-plugins`. Headless SDK paths avoid initializing SDL3 or wgpu.

Use bounded fixed ticks, explicit inputs, and deterministic fixtures. A reference physics backend can cover engine behavior; native solver tests remain separate. A headless pass does not prove GPU or desktop behavior, so keep visual and real-adapter tests for features that need them.

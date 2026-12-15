# Package dependencies

Declare source dependencies in `build.zig.zon` using Zig's package manager. Use a local path during development and a pinned source archive with a resolved fingerprint for published builds.

When an extension relies on another package's selected module, the consuming game's build script should make the dependency and module explicit. Pass the dependency module into the dependent package's build factory. At runtime, declare capability requirements in the module descriptor and let the SDK's `ModuleRegistry` resolve dependency order and report missing capabilities.

Build-time dependencies provide source code. Runtime capability dependencies describe initialization and lifecycle needs. Do not assume one implies the other, and do not link duplicate SDK instances into a game.

# Package compatibility

Check the package's supported Zengy SDK revision, Zig toolchain, target OS and architecture, native library requirements, and ABI version. Static extensions share Zig type identity with the SDK instance selected by the game, so their factories must use that same dependency. A package README does not automatically enforce compatibility: pin a release or commit and compile a clean consumer.

Verify headless support, GPU requirements, and scripting-provider compatibility separately. Native libraries should document their ABI and license and be shipped by the game project at the runtime path they expect.

# Package compatibility

Check the package's supported Zengy SDK revision, Zig toolchain, target OS and architecture, native library requirements, and ABI version. Static extensions share Zig type identity with the SDK instance selected by the game, so their factories must use that same dependency. Packages usually state SDK compatibility as a range, such as `^0.4.0` (`>=0.4.0 <0.5.0`); some keep it in a package-local `zengy.toml` `engine` field. Neither a README nor that field is enforced by the SDK: pin a release or commit and compile a clean consumer.

Verify headless support, GPU requirements, and scripting-provider compatibility separately. Native libraries should document their ABI and license and be shipped by the game project at the runtime path they expect.

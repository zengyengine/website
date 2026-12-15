# First Python script

Python is an optional scripting provider. Add a compatible provider dependency to your game's `build.zig.zon`, then follow the provider repository's instructions to expose the API and register the provider with the game's `ScriptingHost`.

The provider may support lifecycle hooks such as `start` and `update`; the accepted module shape, imports, and available functions are provider-specific. Use its README and examples as the source of truth. A Python source file is executed by the selected runtime provider, not by CPython unless the provider explicitly documents that mode.

The game owns its run and headless test steps in `build.zig`. No Zengy CLI command or language selection is involved.

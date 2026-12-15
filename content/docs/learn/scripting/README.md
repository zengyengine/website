# Scripting

The SDK provides a language-neutral `ScriptingHost` contract, reflection support, and ECS integration points. It does not include or require a scripting VM. A game can use Zig alone or explicitly select a provider package for another language.

Each provider owns its VM, language bindings, editor support, stubs, and any language-specific code generation. Providers register with the host through the public extension APIs. A community provider can use the same contracts as an official provider.

- [Generic scripting API](api.md)
- [Python provider](../../packages/official/scripting-python.md)
- [Scripting package guide](../../packages/creating/scripting-runtimes.md)

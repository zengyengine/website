# Scripting runtime packages

Implement the generic `ScriptingHost` runtime/provider contract for a language or VM. Keep the provider's interpreter, language bindings, editor support, and file conventions inside its package. Core SDK code should depend only on generic lifecycle, reflection, ECS bridge, and capability contracts.

Document how a game declares the provider dependency, composes its module, registers the runtime, configures entrypoints, and runs provider-specific editor tools. A game that does not select a scripting provider should continue to build and run normally. No language gets a special project-template flag or implicit installation path.

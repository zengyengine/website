# Navigation package

Navigation is an optional package maintained at [zengyengine/navigation](https://github.com/zengyengine/navigation). It depends on Character. Declare both compatible source dependencies in the game project.

The project's build should use a single SDK dependency for both package factories, pass the selected Character module to Navigation, and explicitly register the runtime modules. The SDK `ModuleRegistry` resolves runtime capabilities and lifecycle order.

Read the package README and tests for supported bake settings, coordinate rules, capabilities, and platform constraints.

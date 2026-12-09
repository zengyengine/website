# Gameplay framework

> **Availability:** Optional packages. Each has a `v0.1.0` GitHub release. Install with `zengy add zengyengine/<name>@v0.1.0`.

Three independent packages provide reusable gameplay mechanics without game policy:

| Package | Purpose | Repository |
| --- | --- | --- |
| `gameplay-tags` | Namespaced tags, owners, exact and hierarchical queries, batch changes, save data | [zengyengine/gameplay-tags](https://github.com/zengyengine/gameplay-tags) |
| `gameplay-attributes` | Numeric attributes, bounded values, modifiers, duration, stacking, commands and events | [zengyengine/gameplay-attributes](https://github.com/zengyengine/gameplay-attributes) |
| `gameplay-interaction` | Interaction candidates, eligibility and ranking, prompts, hold and cancel per input slot | [zengyengine/gameplay-interaction](https://github.com/zengyengine/gameplay-interaction) |

They are independent. Install any subset:

```sh
zengy add zengyengine/gameplay-tags@v0.1.0
zengy add zengyengine/gameplay-attributes@v0.1.0
zengy add zengyengine/gameplay-interaction@v0.1.0
```

Each package works headless and has no GPU, physics or input dependency. Input actions, visibility queries, prompt text and policy stay with the game.

## Boundaries

- **Tags** are data on entities (`GameplayTags`) and names in a `TagRegistry` resource. The registry never stores entity handles.
- **Attributes** have no built-in health, mana or economy. A game registers its own attributes and issues commands. A game-owned veto can refuse a command before it changes state.
- **Interaction** selects a target and checks it. Selecting a candidate never changes state. `execute` is the only hook that may mutate the game, and it runs only after the target still exists, is in range and passes `validate`.

## Engine composition

Each package exposes an engine module. A managed project composes them automatically:

```zig
try app.registerModule(gameplay_tags.module());
try app.registerModule(gameplay_attributes.module());
try app.registerModule(gameplay_interaction.module());
```

Tag changes and attribute events are delivered at one documented boundary per frame: `gameplay_tags.plugin.flushChanges(app)` and `gameplay_attributes.plugin.flushEvents(app)`.

## Save data

Tags and attributes save through stable names and game-defined keys. Runtime handles are never written.

- `gameplay-tags` writes sorted names. A load policy either rejects unknown names or retains them so they survive a round trip.
- `gameplay-attributes` writes base values and persistent effects through a game-provided `KeyMap`. A failed load leaves the target unchanged.

## Limits

| Package | Limit |
| --- | --- |
| `gameplay-tags` | 512 tags, 4096 claims, 128-byte names |
| `gameplay-attributes` | 64 attributes, 4096 effects, 4096 subjects |
| `gameplay-interaction` | 4 input slots, 32 candidates per query |

## Not included in v0.1.0

- Reflection for tag sets. The SDK reflection schema has no field type for a bitset, so tags use the serialization API. Reflection needs a generic SDK change.
- Abilities, inventory, AI, dialogue and quests. They are conditional in the framework plan and are not published as packages.
- Networking. Interaction slots are local indices.

## Engine pin

Each package's `build.zig.zon` pins the SDK archive it was built against, labelled 0.3.0. That archive is commit `1d3eb33`, an ancestor of the `v0.3.0` tag. Do not change this pin in a consumer.

## See also

- [Official packages](README.md)
- [Use packages](../using-packages.md)
- [Dependencies](../creating/dependencies.md)

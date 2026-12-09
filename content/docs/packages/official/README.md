# Official packages

Official packages are maintained in separate repositories. Official means maintained by the Zengy organization, not a mandatory SDK dependency. The independent SDK defines public contracts and does not select these implementations for a game.

> **Availability:** The official packages are GitHub repositories in the [zengyengine](https://github.com/zengyengine) organization. Each has a `v0.1.0` release tag. Install one with `zengy add zengyengine/<name>@v0.1.0`, or `zengy add <name>` for the newest tag. Unpublished snapshots and branches are not releases.

## Contents

- [Character controller](character.md) — Optional static gameplay module.
- [Navigation](navigation.md) — Optional Recast/Detour navigation module.
- [Jolt physics](physics-jolt.md) — Optional native physics provider.
- [Python runtime](scripting-python.md) — Optional static scripting provider.
- [UI markup](ui-markup.md) — Optional UI frontend.
- [Remote development](remote.md) — Optional development tooling.
- [Gameplay framework](gameplay.md) — Optional tags, attributes and interaction packages (`gameplay-tags`, `gameplay-attributes`, `gameplay-interaction`).

Choose packages in the project, not in the SDK. Each package's `build.zig.zon` records the SDK archive it is built against; do not change that pin in a consumer. The [registry](https://github.com/zengyengine/registry) keeps maintainer release records. The CLI does not read it, so it is not needed to install packages. Maintainer integration tests may explicitly select packages without adding them to the default SDK build.

# Official packages

Official packages are maintained in separate repositories. Official means maintained by the Zengy organization, not a mandatory SDK dependency. The independent SDK defines public contracts and does not select these implementations for a game.

> **Availability:** All six official packages have v0.1.0 releases compatible with SDK v0.3.0. Select compatible versions from the registry. Unpublished migration snapshots are not releases.

## Contents

- [Character controller](character.md) — Optional static gameplay module.
- [Navigation](navigation.md) — Optional Recast/Detour navigation module.
- [Jolt physics](physics-jolt.md) — Optional native physics provider.
- [Python runtime](scripting-python.md) — Optional static scripting provider.
- [UI markup](ui-markup.md) — Optional UI frontend.
- [Remote development](remote.md) — Optional development tooling.

Choose packages in the project, not in the SDK. The [registry](https://github.com/zengyengine/registry) records immutable source and release metadata. Maintainer integration tests may explicitly select packages without adding them to the default SDK build.

# Zengy documentation

Choose the path that fits your goal. You do not need to compile the engine repository to use a compatible prebuilt runtime.

| Path | Start here |
| --- | --- |
| Build a game | [Getting started](getting-started/README.md), then [Learn](learn/README.md) |
| Find a command | [CLI](cli/README.md) |
| Extend your game | [Packages](packages/README.md) |
| Explore working examples | [Examples](examples/README.md) |
| Look up Zig APIs | [API reference](reference/README.md) |
| Contribute to the project | [Contributing](contributing/README.md) |

## Version and availability

Source baseline: Zengy SDK 0.3.0 and the consolidated managed-project implementation. The SDK v0.3.0 and six official v0.1.0 packages are published. Managed composition and a clean public install smoke passed for the registry-based CLI. The GitHub-convention CLI branch was verified with fresh consumers installing the gameplay packages, not yet released. This manual describes the stable release, not unreleased development commands. The minimum Zig version declared by this checkout is 0.17.1. A released binary and installed native package must target compatible SDK/ABI revisions.

- **Current:** present in the inspected source.
- **Provider-dependent:** a contract exists, but the chosen provider determines availability.
- **Partial:** a subset or demonstration exists; do not infer production completeness.
- **Proposed:** not available in the published release. The executable is `zengy`; `-T`/`--template` selects `zeng` (headless) or `edge` (desktop). Export and a general-purpose editor are not yet CLI features.

Use the Zig SDK for full engine access. Script pages document their specific supported APIs, not a promise of parity. This manual is for users and contributors; historical ADRs, internal plans and audits are not part of the public documentation tree.

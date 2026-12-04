# Apply the Zengy documentation replacement

Baseline: `feat/physics` at `1ca549efea4f577a7674b0d8fa34eb70ef8459d5`. This archive contains Markdown only. No source changes have been made. The archive root mirrors the repository; `migration/` is a delivery-only folder, NOT a folder to copy into the repository.

## Replacement rules

1. Verify the target branch and current commit. Check `git status --short`; preserve unrelated local changes. Review all changes since the baseline and update affected docs before merging.
2. Inventory existing first-party tracked Markdown with `git ls-files '*.md'`. Locate references to old docs across the repo, including source comments, CI, build scripts, README links, test fixtures, site navigation and packaging. Do not delete third-party license/notice files, `AGENTS.md`, repository agent configuration, GitHub templates or unrelated documentation required by tooling.
3. Remove the old tracked `docs/` tree in its entirety and copy the archive's `docs/` tree as the replacement. Do not merge old files back. Old `docs/adr/`, `docs/architecture/`, `docs/roadmap/`, `docs/migration/`, audits, phase notes, outdated API/guides and baseline documents are intentionally excluded; Git history is their archive. Do not create `docs/internals/` or an archive under docs. Keep only current public documentation and contributor/reference guides. If a current operational dependency on an old path exists, migrate it to a new canonical guide or non-doc configuration as appropriate.
4. Replace root `README.md` and `CONTRIBUTING.md`; replace first-party subsystem READMEs provided under `src/`, `packages/`, `examples/`, `apps/`. Delete other obsolete first-party README files only after checking their purpose, links and tooling. Never delete directories containing implementation, tests, assets or vendored files simply because a README is obsolete.
5. Keep the `## Module classification` table in `packages/README.md` exactly compatible with `tools/ci/check_architecture.py` (current public modules engine, physics, zengy, zengy_testing). If the architecture has changed, update table and checker consistently. Check `tools/ci/check_bench.sh` for its old baseline doc comment and retarget to `docs/contributing/benchmarking.md`. Retarget the architecture checker docstring from the removed ADR to `docs/contributing/repository-structure.md`. Do not change thresholds or test behavior just to satisfy documentation cleanup.
6. Update all surviving references to removed docs. Use the crosswalk below, not placeholder links or duplicated pages. For GitHub/release docs and site configuration, make sure only the new public tree is indexed.
7. Validate relative Markdown links, heading links, file existence and code fences; validate all source-linked paths against the target revision. Run `python3 tools/ci/check_architecture.py --self-test`, `python3 tools/ci/check_architecture.py`, and the applicable tests. Verify CLI examples against actual parser, scaffold, runtime and matching release. Where feasible, run a clean temporary project creation/headless/desktop smoke and a clean package install. Report any unavailable tools, GPUs or untested platform. Do not alter production logic merely to hide a failing doc example.
8. Show `git diff --stat`, deleted/replaced files, unresolved references and validation results. Do not commit/push unless explicitly requested. Do not copy `migration/` into the target repo.

## Crosswalk

| Old path | New canonical destination |
|---|---|
| `docs/getting-started.md` | `docs/getting-started/README.md` |
| `docs/api/integrated-sdk.md` | `docs/reference/sdk.md` |
| `docs/api/core-app-and-ecs.md` | `docs/reference/README.md` and core-specific pages |
| `docs/api/async-tasks.md` | `docs/reference/tasks.md` |
| `docs/api/data-infrastructure.md` | `docs/reference/assets.md`, `reflection.md`, `prefabs.md` |
| `docs/api/gameplay-foundation.md` | `docs/learn/fundamentals/README.md`, animation and input guides |
| `docs/api/modules-services-and-reflection.md` | `docs/reference/services.md`, `reflection.md`, `plugins.md` |
| `docs/api/c-abi-extensions.md` | `docs/packages/creating/native-extensions.md` |
| `docs/api/optional-packages.md` | `docs/packages/README.md` and `docs/reference/sdk.md` |
| `docs/guides/plugins.md` | `docs/packages/creating/README.md` |
| `docs/releasing.md` | `docs/contributing/releasing.md` |
| `docs/benchmarks-baseline.md` | `docs/contributing/benchmarking.md` |
| `docs/headless-gpu-testing.md` | `docs/contributing/gpu-testing.md` |
| `docs/visual-regression-testing.md` | `docs/contributing/visual-regression.md` |
| `docs/architecture/`, `docs/adr/` | Remove history; relevant current contracts are in reference/contributing |
| `docs/roadmap/`, `docs/migration/`, audits | Remove; historical records remain in Git history |

## Important decisions

The user wants CLI-first UX with public executable `zeng`, generic project templates selected only with `-t`/`--template`, and packages as one public ecosystem. At the inspected commit the binary is still `zengy`, and the template selection is not implemented. This archive intentionally documents real commands and marks the future direction separately. Do not blindly replace command names before code and release changes. No `--language` or equivalent language-selection flag is to be introduced. External scripting runtimes must supply their own manual configuration instructions. Do not expose a separate plugin marketplace or package manager to users.

The ZIP does not change source code, does not create a new release, and does not guarantee a passing clean-machine install. The API reference is a curated guide, not an exhaustive generated declaration index. The source revision was inspected statically; run validation against the actual target checkout.

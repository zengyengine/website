# Website CI

PRs and integration pushes validate the regenerated docs, frozen Bun
dependencies, type checking and the production build. Python and Bun
download caches avoid fetching unchanged dependencies; regeneration and
build checks still execute.

Generate documentation on the contributor branch using bun run docs:generate
and commit generated files before opening or updating the PR. The former
one-time write-enabled documentation refresh workflow is retired.
No generated output is pushed automatically by validation.

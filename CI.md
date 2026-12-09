# Website CI

PRs and integration pushes validate regenerated docs, frozen Bun dependencies,
Cloudflare worker types, TypeScript and the production Worker build. Python and
Bun download caches avoid fetching unchanged dependencies; regeneration and
build checks still execute.

Generate documentation on the contributor branch using bun run docs:generate
and commit generated files before opening or updating the PR. The former
one-time write-enabled documentation refresh workflow is retired.
No generated output is pushed automatically by validation.

CI runs `bun run cf-typegen` before the type check so the Cloudflare bindings
from `cloudflare.config.ts` are available to TypeScript.

# Zengy documentation website

Documentation-first website using the Vinext App Router, Vite, React and TypeScript. The site follows the Cloudflare Workers setup used by the local `test/` Vinext scaffold. The public manual in `content/docs/` documents the Zengy 0.4 SDK (engine branch `release/0.4`); the 0.3 CLI guides are kept under `content/docs/0.3/`.

## Run locally

Requires Bun 1.4.5 and Node.js 22.12 or newer. Cloudflare authentication is not
needed for local development.

```sh
bun install --frozen-lockfile
bun run cf-typegen
bun run dev
```

Open the URL printed by Vite. Build and preview the Worker locally with:

```sh
bun run check
bun run build
bun run start
```

The Vite config uses Vinext with the Cloudflare Vite plugin and the Cloudflare
Images optimizer, matching the local Vinext scaffold. Worker configuration lives
in `cloudflare.config.ts`; generated Cloudflare types and build output are ignored.
Deploy with `bun run deploy` after authenticating with `cf auth login` or setting
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Update documentation

Markdown in `content/docs/` is the canonical manual. Other supplied Markdown files are under the original repository-relative paths in `content/` and exposed in the Source documentation section. To regenerate the committed HTML and JSON indexes, use Python 3.10+:

```sh
python -m venv .venv
# Activate the virtual environment for your platform.
python -m pip install -r requirements-docs.txt
bun run docs:generate
```

Restart the dev server or rebuild after regenerating. Python is needed only for
documentation generation. The generator escapes raw HTML, highlights fenced code
using Pygments, assigns heading IDs, rewrites internal links and verifies every
document route. Relative links to files not supplied in the ZIP use the pinned
GitHub source URL. Do not manually edit `generated/` or
`public/search-index.json`.

## Structure

- `app/`: Vinext App Router, landing page, catch-all documentation route, global styles.
- `components/`: navigation tree, theme, search and copy controls.
- `lib/`: typed access to generated content and navigation.
- `content/`: all supplied Markdown files, preserved byte-for-byte.
- `generated/`: server-side pages and navigation, generated from Markdown.
- `public/`: logo and lazy-loaded full-text search index.
- `scripts/`: Markdown conversion and link validation.

## Validation and limitations

The supplied Markdown is source-reviewed; code samples are preserved as supplied
and are not run or certified by this website. Local development and preview use
the Cloudflare Vite integration; a successful local build does not verify a
deployed Worker or live external links.
#

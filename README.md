# OVOK Docs

Documentation for the OVOK healthcare API platform, built with Docusaurus 3 and MDX.

## Local development

```bash
pnpm install
pnpm start       # http://localhost:3000
pnpm build       # static build into ./build
pnpm typecheck
```

Node 18 or newer is required.

## Reading experience

The public documentation is served at the site root. The desktop layout pairs one
navigation sidebar with one reading column. Search uses the local Lunr index, and
each document includes a Copy for AI menu that uses the generated raw Markdown
mirror under `static/llms/`.

The interface follows the OVOK landing page: near-white surfaces, the lilac-to-
purple mark colors, Geist for interface and article text, and Geist Mono for code.

## Writing docs

Author Markdown or MDX pages under `docs/production/`. The overview is
`docs/production/intro.md`, mounted at `/`. Add each new page to
`sidebars/production.ts` so readers can find it from the sidebar.

The site publishes one version: Production. Search indexes the production docs,
and `pnpm gen:llms` refreshes the Markdown copies used by Copy for AI.

<h1><img src="src/assets/logo.svg" alt="shiome" height="42" /></h1>

A personal RSS reader. A single Cloudflare Worker serves a Solid SPA and a Hono API.

## Development

```sh
mise install
pnpm install
pnpm dev
```

Run `hk install --mise` once per clone to format staged files and check the commit message (Conventional Commits) on every commit. CI runs the format check, lint, type check, tests, and build.

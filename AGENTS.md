# Agent guidelines (cv)

- Default PR base branch: **main**
- Hosting target: Cloudflare Workers via `@astrojs/cloudflare` and `cf` CLI (`cloudflare.config.ts`, worker name `cv`)
- Node 22 and pnpm are pinned in `mise.toml` `[tools]`; run `mise install`, `pnpm i`, then `mise check` (lint + typecheck) before pushing

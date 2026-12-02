### Build a simple static page with your own Google Sheet

If you know some CSS and spreadsheet, clone the spreadsheet and change it up!

- change the styles, data and layout
- use CSS Grid to layout a row however you want with grid areas

### Example google sheet

https://docs.google.com/spreadsheets/d/1qg2g3E1F1o6cIpt5E6gDh0Ctv-8btBTEY2AYoXJ73eM/edit?usp=sharing

### How it works

- first row of each sheet is the header.
- `_config` is a special sheet. the page title on the browser tab is `_config.title`
- if `_config.page` is `main` it looks for the sheet named `main.layout`. renders the page by rows, top to bottom from the `component` column. skips first row header
- `component` of `nav, roles, footer` match actual sheet names, holding data. **remove them all and create your own :)**
  - for example, change `_config.page` to `intro`, it will look for sheet `intro.layout` (add it) for layout and under `components` column add `intro` so it looks for `intro` sheet (add it) for data and `intro.css` (add it) for styles.
- back to `nav` sheet, rows are rendered top to bottom. skips first row header
- `nav` data sheet matches style sheet `nav.css`:
  - `_container` and `_row` are reserved `key`column values. `_container` wraps `_row`s.
  - a `_row` wraps your `key` values like `header, profile, <img>photo`, and they can be rearranged using CSS Grid within a `_row`
  - `header, profile, <img>photo` under `key` column in `nav.css` matches first row headers in `nav` sheet.
  - other than `key` column, remaining columns are css styles in `camelCase` like `maxWidth`. `className` is for tailwind styles https://tailwindcss.com/ :tada:
- images have a prefix `<img>` and the value is an image url
- links have a prefix `<a>` and the value is a website url
- tip: use formula `=nav!A2` for dynamic binding between `nav` and `nav.css` sheets

### Load your own google sheet (share it as a public link)

Demo: https://cv.vince-lohhh.workers.dev/load/1qg2g3E1F1o6cIpt5E6gDh0Ctv-8btBTEY2AYoXJ73eM (home: https://cv.vince-lohhh.workers.dev/)

### Deploy (Cloudflare Workers)

**Automatic:** pushes to **`develop`** run [`.github/workflows/deploy-cloudflare.yml`](.github/workflows/deploy-cloudflare.yml) (`workflow_dispatch` also available). No `cf auth login` in CI — only repository secrets.

**Secrets** (GitHub → **Settings** → **Secrets and variables** → **Actions**):

| Secret                  | Purpose                                                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | API token with **Account** → **Workers Scripts** → **Edit** on the target account (Cloudflare template: _Edit Cloudflare Workers_) |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID from the Cloudflare dashboard (**Workers & Pages** → account sidebar, or **Account home**)                              |

Verify credentials before the first CI deploy:

```bash
export CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=…
pnpm exec wrangler whoami
pnpm build && pnpm run deploy:workers
```

**Manual (local):**

```bash
pnpm i
pnpm build
cf auth login       # or export CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID
pnpm run cf:dev     # local workerd smoke
pnpm run cf:deploy  # preferred once `cf` supports Astro 6 Build Output
# until then:
pnpm run deploy:workers   # → https://cv.vince-lohhh.workers.dev
```

`1qg2g3E1F1o6cIpt5E6gDh0Ctv-8btBTEY2AYoXJ73eM` is the Google Sheet ID

Feel free to leave comments on what you liked, what could be better, fork it and make it your own :)
https://twitter.com/vinzloh

#### Built with Astro + Tailwind + TypeScript + PapaParse :fire:

---

## Getting Started

Requires **Node 22.12+** (see `.nvmrc`). Checkout branch `cursor/cloudflare-migration-466a` (or `develop` after [PR #99](https://github.com/vinzloh/cv/pull/99) merges) — `develop` before merge has no `cf` scripts and expects Node 20.

```bash
$ pnpm i          # required; otherwise `cf: not found`
$ pnpm dev        # Astro dev in workerd (--host 0.0.0.0 for cloud / LAN preview)
# or
$ pnpm run cf:dev # same stack via cf CLI (forwards --host to astro dev)
```

Dev listens on **port 4321** by default (Astro). Scripts pass `--host 0.0.0.0` so a **Cursor cloud desktop** or other remote browser can use the **Network** URL printed in the terminal, not `localhost`. For localhost-only, run `pnpm exec astro dev`.

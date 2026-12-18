This is Markus Schacherbauer's personal homepage and blog at https://schacherbauer.me. It's an [EmDash](https://emdashcms.com) site (a CMS built on Astro) running on Cloudflare Workers, with D1 for the database and R2 for media. It started from the EmDash blog template, but the pages, schema and design have all been replaced. Don't trust template defaults: check the files listed below.

## Commands

```bash
pnpm dev              # Astro dev server at http://localhost:4321, admin at /_emdash/admin
pnpm run typecheck    # astro check
pnpm run deploy       # astro build + cf deploy --prebuilt (needs `pnpm exec cf auth login`)
npx emdash types      # Regenerate TypeScript types from a running site
```

On a fresh local database, `GET /_emdash/api/setup/dev-bypass?content=1` finishes setup with the seed content (dev only).

## Key files

| File | Purpose |
| --- | --- |
| `astro.config.mjs` | Astro + EmDash config: D1, R2, Cloudflare Access login, fonts (IBM Plex Mono, Caveat), icons |
| `cloudflare.config.ts` | Worker `schacherbauer-blog`: D1 `schacherbauer-me`, R2 `schacherbauer-me-media`, Durable Object, cron trigger |
| `src/worker.ts` | Worker entrypoint (re-exports EmDash's worker) |
| `src/live.config.ts` | EmDash loader registration (boilerplate, don't modify) |
| `seed/seed.json` | Schema and initial content |
| `emdash-env.d.ts` | Generated collection types |
| `src/layouts/Layout.astro` | The only layout: head, nav menu, footer and all global styles and design tokens |
| `src/components/Card.astro` | The dashed, tilted card used on every page |
| `src/utils/rotations.ts` | `getRot(i)`, the tilt pattern for card lists |
| `src/utils/locale.ts` | Locale-aware date formatting |

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Name and tagline, newest status update as a speech bubble, a flip card (haiku on the front; the visitor's city → Cloudflare data center and a PoP ticker on the back), nav cards with counts (posts, years of experience, certifications) |
| `/blog` | Post cards, newest first |
| `/blog/[slug]` | A post (Portable Text) |
| `/work` | Jobs, newest first; the current job's badge is in the accent color |
| `/education` | Academic history, certifications, publications |
| `/rss.xml` | Feed of posts |
| `/404` | "There's no place like home" card |

There are no category, tag or search pages, and there are no comments.

## Content and schema

All content lives in EmDash, not in this repo. Edit it in the admin. Don't hard-code content into pages.

| Collection | Fields | Used on |
| --- | --- | --- |
| `posts` | title, excerpt, content | `/blog`, `/blog/[slug]`, `/rss.xml`, home count |
| `status_updates` | title, posted_on | Home speech bubble (newest one) |
| `jobs` | title, org, location, period, start_date, description | `/work`, home years-of-experience badge |
| `education` | title, institution, location, period, start_date, grade, focus, minor, thesis, note | `/education` |
| `certifications` | title, subtitle, issued_on, link | `/education`, home count |
| `publications` | title, year, authors, venue, links | `/education` |

No taxonomies or widget areas. One menu, `primary` (Blog, Work, Education). Site settings: `title` and `tagline` ("Solutions Engineer @ Cloudflare").

## Admin login

The EmDash admin (`/_emdash`) sits behind Cloudflare Access, and EmDash uses Access as its login (`auth: access(...)` in `astro.config.mjs`, team domain `schachem.cloudflareaccess.com`). The Access app's AUD tag is the Worker secret `CF_ACCESS_AUDIENCE`. Uploaded media (`/_emdash/api/media/file/*`) stays public. `pnpm dev` uses passkeys instead.

## Look and feel

- **Paper and ink.** Cream background (`--bg: #fbf7eb`) with a dot grid and faint noise, near-black text (`--text`), and one accent: Cloudflare orange (`--link: #F6821F`). All tokens are in the `:root` block of `src/layouts/Layout.astro`.
- **Type.** IBM Plex Mono (`--font-mono`) for everything. Caveat (`--font-hand`) only for handwritten touches on the home page.
- **Cards.** Use `Card.astro`: a 1px dashed border, 2px radius, a slight tilt (`rot`, from `getRot(i)` in lists) and a small tilted badge in the corner. `accent` makes the badge orange.
- **Voice.** Short, dry and a bit playful. There's a running "home" / `127.0.0.1` theme (the "One Two Sev-en **Dot**" haiku, the 404 page) and nods to Cloudflare's network.
- Global styles live in `Layout.astro`, and page-specific styles sit in each page's `<style>` block. There's no `tokens.css` or `theme.css`.

## Rules

- All pages are server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- Pass query cache hints to `Astro.cache.set(...)` when `Astro.cache?.enabled`, as the existing pages do. Use the `WithCacheHint` variants for site settings and menus.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ULID (for API calls).
- Image fields are objects (`{ src, alt }`), not strings. Render them with `<Image image={...} />` from `"emdash/ui"`.
- Don't add a second accent color or swap the monospace font. If something needs color, use `--link`.
- New pages use `Layout.astro` and `Card.astro`, so the header, footer and cards stay consistent.

## Skills and docs

Agent skills are in `.agents/skills/` (also linked as `.claude/skills/`):

- **building-emdash-site**: querying content, Portable Text, schema and seed files, menus, SEO. Start here.
- **creating-plugins**: EmDash plugins.
- **emdash-cli**: CLI for content, seeding and type generation.

The EmDash docs are available as an MCP server at `https://docs.emdashcms.com/mcp` (preconfigured in `.mcp.json`). Check APIs there instead of relying on memory.

## Related repos

Cloudflare's own pages for this domain (the Access login and "not allowed" pages, and the tunnel error page) aren't in this repo. They live in `../schacherbauer-cloudflare-pages`. They copy this site's look from `src/layouts/Layout.astro`, so if you change colors or fonts there, tell the user those pages may need the same change.

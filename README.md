# schacherbauer.me

Personal homepage of Markus Schacherbauer, built with [EmDash](https://emdashcms.com) (Astro) and deployed on Cloudflare Workers with D1 and R2.

## Content

All content lives in EmDash, not in this repo. Edit it in the admin at `/_emdash/admin`.

| Collection       | Shown on                                   |
| ---------------- | ------------------------------------------ |
| `posts`          | `/blog`, `/blog/[slug]`, `/rss.xml`        |
| `status_updates` | Speech bubble on the home page (newest one) |
| `jobs`           | `/work` (sorted by start date)             |
| `education`      | `/education` → Academic                    |
| `certifications` | `/education` → Certifications, home badge  |
| `publications`   | `/education` → Publications                |

The schema and the initial content are in `seed/seed.json`. The nav menu (`primary`) and site title/tagline are editable in the admin.

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:4321, admin at /_emdash/admin
```

On a fresh local database, `GET /_emdash/api/setup/dev-bypass?content=1` finishes setup with the seed content (dev only).

## Deploy

Configured in `cloudflare.config.ts` (Worker `schacherbauer-blog`, D1 `schacherbauer-me`, R2 `schacherbauer-me-media`).

```bash
pnpm exec cf auth login
pnpm run deploy
```

Agent guidance for EmDash lives in `AGENTS.md` and `.agents/skills/`.

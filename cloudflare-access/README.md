# Cloudflare Access pages

Custom Access login and access-denied pages in the site's style (Liquid, contract version 2).

| File | Access page type |
| --- | --- |
| `access-login.html` | `login` |
| `access-denied.html` | `identity_denied` |

To update a page after editing:

```bash
cf zero-trust access custom-pages validate --type login --template="$(cat access-login.html)"
cf zero-trust access custom-pages update <uid> --type login --custom-html="$(cat access-login.html)" --contract-version 2
```

## Admin login

The EmDash admin (`/_emdash`) sits behind Cloudflare Access, and EmDash uses Access as its login (`auth: access(...)` in `astro.config.mjs`). The Access app's AUD tag is set as the Worker secret `CF_ACCESS_AUDIENCE`. Uploaded media (`/_emdash/api/media/file/*`) stays public for visitors. Local development (`pnpm dev`) uses passkeys instead.

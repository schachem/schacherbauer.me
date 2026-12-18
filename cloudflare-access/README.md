# Cloudflare Access pages

Custom Access pages in the site's style, used by the `Z2MQTT` and `schacherbauer.me — EmDash admin` Access apps.

| File | Access page type | Custom page name |
| --- | --- | --- |
| `access-login.html` | `login` | schacherbauer.me login |
| `access-denied.html` | `identity_denied` | schacherbauer.me identity denied |

Both use Liquid (contract version 2). To update one after editing:

```bash
cf zero-trust access custom-pages validate --type login --template="$(cat access-login.html)"
cf zero-trust access custom-pages list   # find the page's uid
cf zero-trust access custom-pages update <uid> --name "schacherbauer.me login" --type login --custom-html="$(cat access-login.html)" --contract-version 2
```

## EmDash admin protection

Access app **schacherbauer.me — EmDash admin** protects `schacherbauer.me/_emdash` (and everything under it) with the reusable `Only_Allow_Me` policy, the two custom pages above, and a 24 h session.

Access is also EmDash's login. `astro.config.mjs` sets `auth: access({ teamDomain: "schachem.cloudflareaccess.com" })`, and EmDash checks the Access JWT against the app's AUD tag, stored as the Worker secret `CF_ACCESS_AUDIENCE`. In production there are no passkeys, magic links or invites. Under `astro dev`, EmDash falls back to passkeys. EmDash matches users by email, and the existing admin keeps its role.

The Worker is served only on `schacherbauer.me`. Its workers.dev address and preview URLs are off (`workersDev: false`, `previewUrls: false` in `cloudflare.config.ts`). Draft previews use EmDash's signed `?_preview=` links on the real domain, and code changes are tested locally. If branch previews are needed later, turn on the Worker's own Access with "Previews only", and add the preview hosts' `/_emdash` path to the admin app so EmDash sees the same audience.

One path is left public with an Access *public path override* (not logged by Access):

- `/_emdash/api/media/file/*` — uploaded media (post images) served to visitors.

EmDash also treats search (`/_emdash/api/search`) and comments (`/_emdash/api/comments/`) as public. This site uses neither; add overrides if that changes.

### CLI and MCP

- **EmDash CLI:** with `cloudflared` installed, the CLI fetches an Access token itself (`cloudflared access token` / `login`). For automation, use an Access service token with a Service Auth policy, sent through `EMDASH_HEADERS`.
- **MCP:** not set up. The MCP endpoint accepts only EmDash bearer tokens, and Access redirects clients before they reach it. Enabling it would mean public overrides for `/_emdash/api/mcp` and the OAuth token endpoints, while the consent page `/_emdash/oauth/authorize` stays behind Access. EmDash does not document this setup, so test it before relying on it.

### Rollback

Remove the `auth: access(...)` block from `astro.config.mjs` and redeploy. The Access app stays in front of the admin. The setup passkey was deleted after the switch, so the admin user has no passkey. To sign in after a rollback, first register a passkey for the existing admin user through the database, or keep Access mode.

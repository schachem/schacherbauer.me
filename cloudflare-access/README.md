# Cloudflare Access pages

Custom Access pages in the site's style, used by the `Z2MQTT` and `Blog Preview URLs` Access apps.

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

Access app **schacherbauer.me — EmDash admin** protects `schacherbauer.me/_emdash` (and everything under it) with the reusable `Only_Allow_Me` policy, the two custom pages above, and a 24 h session. EmDash's own passkey login still applies behind it.

One path is left public with an Access *public path override* (not logged by Access):

- `/_emdash/api/media/file/*` — uploaded media (post images) served to visitors.

EmDash also treats search (`/_emdash/api/search`) and comments (`/_emdash/api/comments/`) as public. This site uses neither; add overrides if that changes.

The EmDash CLI and MCP endpoint against production now need an Access service token (Service Auth policy) or a browser session.

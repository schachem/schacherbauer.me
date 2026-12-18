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

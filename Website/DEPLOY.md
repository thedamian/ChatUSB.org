# Deploying to Cloudflare Pages

The site is static: `index.html`, `styles.css`, `script.js`, `images/`. There is no build step.

## Option A: command line (direct upload)

From this `Website` folder:

```powershell
npx wrangler login
npx wrangler pages project create chatusb --production-branch main
npx wrangler pages deploy
```

`wrangler.toml` supplies the project name and output folder, so later deploys are just `npx wrangler pages deploy`.

## Option B: connect the GitHub repository

In the Cloudflare dashboard: Workers & Pages → Create → Pages → Connect to Git, then:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | *(leave empty)* |
| Build output directory | `/` |
| Root directory (advanced) | `Website` |

Every push to `main` then publishes automatically.

## Custom domain

Pages project → Custom domains → add `chatusb.org` (and `www.chatusb.org` if wanted). The canonical URL, sitemap and robots file already assume `https://chatusb.org`.

## Keep the privacy promise true

The footer and privacy policy say the site has no trackers, and `_headers` sets a Content-Security-Policy that blocks anything not served from the site itself. Leave these Cloudflare features **off** for this site, since they inject scripts (the policy would block them anyway and log console errors):

- Web Analytics (Pages project → Metrics → Web Analytics)
- Rocket Loader and Email Address Obfuscation (zone → Speed / Scrape Shield)

## What the extra files do

- `_headers`: security headers, caching, and `noindex` on the `*.pages.dev` address.
- `_redirects`: hides the deploy files and adds `/buy`, `/download`, `/github` short links.
- `404.html`: the not-found page Pages serves automatically.
- `robots.txt`, `sitemap.xml`, `favicon.svg`: search and browser basics.

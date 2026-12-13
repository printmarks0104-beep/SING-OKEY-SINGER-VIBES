# SING’OKEY website (Cloudflare Pages)

Cloudflare project: `singokey`, production branch `main`, root `website`, build `npm run build`, output `out`.

Copy this entire website directory into the root of the existing public SING-OKEY-SINGER-VIBES repository without replacing its README. Commit and push. Cloudflare is configured to deploy from main automatically. Do not include private Android source, signing keys, assets, or .env files.

Local check: npm install, npm run typecheck, npm run build. Pages Function `/api/releases` fetches the public GitHub release list and filters for customer APKs; optional `GITHUB_TOKEN` is a Cloudflare secret, not a browser variable. A download is not cryptographic verification of the APK. This is a promotional website, not a browser karaoke engine.

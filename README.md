# Elephant landing page

The website for [Elephant](https://github.com/CommandLineCoding/Elephant), a private, open-source messenger you can run yourself. It is a static [Astro](https://astro.build) site with no client-side framework, no third-party scripts and self-hosted fonts.

## Run it

You need Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
npm run preview  # serves dist/ locally
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | The page, made of the section components |
| `src/components/` | Hero, Promise, Screenshots, Features, GetStarted, Developers, Footer |
| `src/data/site.ts` | Copy, feature lists, the roadmap milestones and every link to GitHub |
| `src/styles/global.css` | Colour tokens, type scale and shared styles |
| `src/assets/screenshots/` | App screenshots. Most are copied from `docs/screenshots/v1.0.0` in the Elephant repo. `sign-in`, `sign-in-dark`, `server` and `appearance` were captured from the v1.0.0 release APK on an Android emulator |
| `src/assets/upcoming/` | Planned screens exported from the Figma design, shown in the "What's next" section |
| `public/` | Favicon, share image, `_headers` for Cloudflare |
| `worker/` | The Worker that passes `/api` to the server |
| `wrangler.jsonc` | Cloudflare config: static assets, the `/api` rule and the route |
| `.github/workflows/` | Build on every change, deploy on `main` |

The page lists only what works in the released app. Before a release changes that, update `src/data/site.ts` and the platform chips in `src/components/Hero.astro`. When 2.0.0 ships, replace the screenshots.

The "What's next" section is planned work, not shipped work. Its cards come from the milestones on GitHub. Update `roadmap` in `src/data/site.ts` when a milestone ships or changes, and drop its screen from the previews once the real one is in the app.

## Deploy to Cloudflare

One Cloudflare Worker, `elephant-landing`, serves the whole of `elephant.commandlinecoding.in`. It is set up in `wrangler.jsonc`:

- The built site in `dist/` is served as static assets.
- Requests to `/api` and `/api/...` wake `worker/index.js`, which passes them straight to the Elephant server. The DNS record keeps pointing at the server.

GitHub Actions builds and deploys it (`.github/workflows/deploy.yml`). Pull requests only build. A push to `main` builds and then runs `wrangler deploy`.

### One-time setup

1. **Create an API token.** In Cloudflare, go to **My Profile**, then **API Tokens**, then **Create Token**, and use the **Edit Cloudflare Workers** template. Set Account Resources to your account and Zone Resources to the `commandlinecoding.in` zone. The token needs permission to edit Workers and Workers routes.
2. **Add two repository secrets** to `CommandLineCoding/Elephant-landing` (Settings, then Secrets and variables, then Actions):
   - `CLOUDFLARE_API_TOKEN`: the token from step 1.
   - `CLOUDFLARE_ACCOUNT_ID`: your account ID, which is in the dashboard address and on the Workers overview page.
3. **Turn off Cloudflare's own Git build** if the Worker was created from the dashboard with a connected repository. Open the Worker, go to **Settings**, then **Builds**, and disconnect the repository, so only GitHub Actions deploys.
4. **Merge to `main`.** The first deploy takes over the route `elephant.commandlinecoding.in/*`.
5. In the dashboard, open the Worker, go to **Settings**, then **Domains & Routes**, and set the failure mode of the route to **Fail open**. If the Worker ever errors, requests go straight to the server and the API stays up.

### Check it

```sh
curl -I https://elephant.commandlinecoding.in/api/health   # still answers from the server
curl -I https://elephant.commandlinecoding.in/             # the landing page
```

To undo it, delete the route in the dashboard. `/` goes back to the server and the API is untouched.

### Run the same build by hand

```sh
npm run build
npx wrangler deploy --dry-run   # checks the config without logging in or deploying
```

## Licence

AGPL-3.0, the same as the app. See [LICENSE](LICENSE).

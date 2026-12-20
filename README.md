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
| `worker/` | The Cloudflare Worker that splits `/api` from the site |

The page lists only what works in the released app. Before a release changes that, update `src/data/site.ts` and the platform chips in `src/components/Hero.astro`. When 2.0.0 ships, replace the screenshots.

The "What's next" section is planned work, not shipped work. Its cards come from the milestones on GitHub. Update `roadmap` in `src/data/site.ts` when a milestone ships or changes, and drop its screen from the previews once the real one is in the app.

## Deploy to Cloudflare

The site is a Cloudflare Pages project. A small Worker in front of `elephant.commandlinecoding.in` sends `/api` to the Elephant server and everything else to Pages. That host already serves the API, so the Worker keeps both on one address.

### 1. Create the Pages project

In the Cloudflare dashboard, go to **Workers & Pages**, then **Create**, then **Pages**, then **Connect to Git**. Pick `CommandLineCoding/Elephant-landing` (install the Cloudflare Pages GitHub app on the organisation if it asks). Use these settings:

| Setting | Value |
| --- | --- |
| Project name | `elephant-landing` |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `SITE_URL` = `https://elephant.commandlinecoding.in` |

The Node version comes from `.node-version`. After the first build the site is live at `https://elephant-landing.pages.dev`. Every merge to `main` deploys again, and every pull request gets a preview address.

`SITE_URL` sets the canonical URL, the sitemap, `robots.txt` and the share card.

### 2. Add the Worker

Do not add `elephant.commandlinecoding.in` as a custom domain on the Pages project. The Worker serves that address, and the DNS record keeps pointing at the server.

```sh
cd worker
npx wrangler login
npx wrangler deploy
```

`worker/wrangler.toml` has the route `elephant.commandlinecoding.in/*`. If the Pages project has another name, change `PAGES_HOST` there first. Then, in the dashboard, open the Worker, go to **Settings**, then **Domains & Routes**, and set the failure mode of the route to **Fail open**. If the Worker ever errors, requests then go straight to the server, so the API stays up.

### 3. Check it

```sh
curl -I https://elephant.commandlinecoding.in/api/health   # still answers from the server
curl -I https://elephant.commandlinecoding.in/             # now the landing page
```

To undo it, delete the route in the dashboard. `/` goes back to the server and the API is untouched.

## Licence

AGPL-3.0, the same as the app. See [LICENSE](LICENSE).

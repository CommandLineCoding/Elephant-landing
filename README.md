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

The page lists only what works in the released app. Before a release changes that, update `src/data/site.ts` and the platform chips in `src/components/Hero.astro`. When 2.0.0 ships, replace the screenshots.

The "What's next" section is planned work, not shipped work. Its cards come from the milestones on GitHub. Update `roadmap` in `src/data/site.ts` when a milestone ships or changes, and drop its screen from the previews once the real one is in the app.

## Deploy to Cloudflare Pages

Create a Pages project from this repository with these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `SITE_URL` set to the public address, for example `https://elephant.commandlinecoding.in` |

`SITE_URL` sets the canonical URL, the sitemap, `robots.txt` and the share card. The Node version comes from `.node-version`.

### Sharing a host with the API

The Elephant server answers on `/api` at the same host. If the site takes over `elephant.commandlinecoding.in`, `/api` must still reach the server. One way is a Worker route on `elephant.commandlinecoding.in/*`:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return fetch(request); // the server the DNS record points at
    }
    url.hostname = '<your-project>.pages.dev';
    return fetch(new Request(url, request));
  },
};
```

## Licence

AGPL-3.0, the same as the app. See [LICENSE](LICENSE).

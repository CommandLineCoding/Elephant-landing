// Runs in front of elephant.commandlinecoding.in.
//   /api and /api/...  go straight to the Elephant server, unchanged.
//   everything else    is the static site in dist/ (served by Workers assets).
//
// wrangler.jsonc only wakes this script for /api, so the site itself is served
// without invoking it. The check below is a safety net.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      // A route (not a custom domain) sends this to the origin the DNS record points at.
      return fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};

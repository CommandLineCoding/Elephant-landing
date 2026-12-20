// Sits in front of elephant.commandlinecoding.in.
//   /api and /api/...  go straight to the Elephant server, unchanged.
//   everything else    is served by the Cloudflare Pages site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return fetch(request);
    }

    const publicHost = url.host;
    url.hostname = env.PAGES_HOST;
    const response = await fetch(new Request(url, request), { redirect: 'manual' });

    // Keep redirects on the public address instead of the pages.dev one.
    const location = response.headers.get('Location');
    if (location) {
      const target = new URL(location, url);
      if (target.hostname === env.PAGES_HOST) {
        target.host = publicHost;
        const headers = new Headers(response.headers);
        headers.set('Location', target.href);
        return new Response(response.body, { status: response.status, headers });
      }
    }
    return response;
  },
};

// Cloudflare Worker with Static Assets: 410 handler for retired URLs.
// Replaces functions/[[path]].js for Workers Builds.

const GONE = new Set([
  '/ambubachi-mela-2025-guide',
  '/ambubachi-mela-2025-guide.html',
  '/hi/ambubachi-mela-2025-guide',
  '/hi/ambubachi-mela-2025-guide.html',
  '/about-kamakhya-temple-guwahati',
  '/about-kamakhya-temple-guwahati.html',
  '/ambubachi-mela-kamakhya',
  '/ambubachi-mela-kamakhya.html',
  '/mayong-to-kamakhya-distance',
  '/mayong-to-kamakhya-distance.html',
  '/hi/mayong-to-kamakhya-distance',
  '/hi/mayong-to-kamakhya-distance.html',
  '/kamakhya-temple-timings-guide',
  '/kamakhya-temple-timings-guide.html',
  '/hi/kamakhya-temple-timings-guide',
  '/hi/kamakhya-temple-timings-guide.html',
  '/how-to-reach-kamakhya-temple',
  '/how-to-reach-kamakhya-temple.html',
  '/hi/how-to-reach-kamakhya-temple',
  '/hi/how-to-reach-kamakhya-temple.html',
  '/mayong-village-travel-guide',
  '/mayong-village-travel-guide.html',
  '/hi/mayong-village-travel-guide',
  '/hi/mayong-village-travel-guide.html',
  '/kamakhya-shakti-peetha-significance',
  '/kamakhya-shakti-peetha-significance.html',
  '/hi/kamakhya-shakti-peetha-significance',
  '/hi/kamakhya-shakti-peetha-significance.html',
  '/black-magic-symptoms-signs',
  '/black-magic-symptoms-signs.html',
  '/hi/black-magic-symptoms-signs',
  '/hi/black-magic-symptoms-signs.html',
  '/vashikaran-myths-vs-reality',
  '/vashikaran-myths-vs-reality.html',
  '/hi/vashikaran-myths-vs-reality',
  '/hi/vashikaran-myths-vs-reality.html',
  '/tantrik-consultation-guide',
  '/tantrik-consultation-guide.html',
  '/hi/tantrik-consultation-guide',
  '/hi/tantrik-consultation-guide.html',
  '/developer-declaration',
  '/developer-declaration.html',
]);

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page removed | Deepak Tantrik</title>
<style>
  body { margin: 0; background: #FAF7F2; color: #1F1D1A; font: 400 17px/1.7 Georgia, "Times New Roman", serif; }
  main { max-width: 620px; margin: 0 auto; padding: 12vh 24px; }
  h1 { margin: 0 0 16px; color: #6E2C27; font-size: clamp(2rem, 4vw, 2.75rem); line-height: 1.15; font-weight: 600; }
  p { margin: 0 0 18px; color: #574F46; }
  a { color: #6E2C27; text-decoration: underline; text-underline-offset: 3px; }
  a:hover { color: #54201C; }
</style>
</head>
<body>
<main>
  <h1>This page has been removed</h1>
  <p>The page you requested is no longer published. It was retired as part of a review of the site, so this address now returns "Gone".</p>
  <p>Return to the <a href="/">home page</a>, browse the <a href="/services">services</a>, or <a href="/contact">contact Deepak Tantrik</a>. Hindi readers can start at <a href="/hi/">हिन्दी मुख्य पृष्ठ</a>.</p>
</main>
</body>
</html>`;

const HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'X-Robots-Tag': 'noindex',
  'Cache-Control': 'public, max-age=3600',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname;
    // Normalize trailing slashes (except root)
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    if (GONE.has(path)) {
      // Return 410 with the same HTML and headers
      if (request.method === 'HEAD') {
        return new Response(null, { status: 410, headers: HEADERS });
      }
      return new Response(PAGE, { status: 410, headers: HEADERS });
    }

    // Otherwise, try to serve from static assets
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) {
      return res;
    }

    // Fallback to custom 404 page
    const notFoundReq = new Request(new URL('/404.html', request.url), request);
    const notFoundRes = await env.ASSETS.fetch(notFoundReq);
    if (request.method === 'HEAD') {
      return new Response(null, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    return new Response(notFoundRes.body, {
      status: 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};
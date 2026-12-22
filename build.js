// build.js - the generator. Single source of truth for every HTML file.
//
// NEVER hand-edit anything in the output. Content lives in content/. A hand-edit
// is silently discarded on the next build, which is how the v3 bug log happened.
//
//   node build.js
//
// Then: node verify.js && node audit.js

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const SITE = require('./content/site');
const UI = require('./content/ui');
const { RENDERERS, notFoundPage } = require('./content/render');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const BUILD_DATE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

const escAttr = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function gitLastModified() {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', 'content'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim() || null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// head() - every SEO-critical tag in one place.
// ---------------------------------------------------------------------------
function head(page, kind) {
  const hi = UI.isHi(page.slug);
  const canonical = SITE.url(page.slug);
  const og = SITE.domain + SITE.ogImage;
  const fontCss = hi ? SITE.fontCssHi : SITE.fontCss;
  const twin = UI.twinOf(page.slug);
  const noindex = page.noindex === true;

  // The four governance documents ask crawlers to fetch them (a legal page
  // nobody can fetch is useless) and then asks them not to keep them. `follow`
  // is deliberate: the legal links in the footer are how they are discovered.
  // max-image-preview and friends are SERP directives, so they are meaningless
  // on a page that will never appear in a result, and are omitted.
  const robots = noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // hreflang. Reciprocal, self-referencing, x-default, and ONLY for languages
  // that exist. v3 pointed every page at /hi/ and /bn/ URLs that 404'd; those
  // URLs are now guarded by UI.twinOf, which returns null when there is no
  // translation, in which case the hi entry is omitted entirely.
  //
  // Every page must name ITSELF for its own language. Omitting the self-entry
  // on a Hindi page was a real bug caught by verify.js section 6.
  //
  // A noindex page gets NO hreflang at all. hreflang is a request to index and
  // to treat this URL as the language alternate for a set of URLs; emitting it
  // next to a noindex meta asks for two opposite things at once. The 404 has
  // always been handled the same way, and verify.js section 6 skips both.
  const enSelf = hi ? SITE.url(page.slug.slice(3)) : canonical;
  const hreflang = noindex
    ? ''
    : [
        `<link rel="alternate" hreflang="en" href="${enSelf}">`,
        hi ? '' : twin ? `<link rel="alternate" hreflang="hi" href="${twin}">` : '',
        hi ? `<link rel="alternate" hreflang="hi" href="${canonical}">` : '',
        `<link rel="alternate" hreflang="x-default" href="${enSelf}">`,
      ]
        .filter(Boolean)
        .join('\n  ');

  return `<!DOCTYPE html>
<html lang="${hi ? 'hi' : 'en'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${page.title}</title>
  <meta name="description" content="${page.desc}">
  <meta name="author" content="${SITE.name}">
  <meta name="theme-color" content="${SITE.theme}">
  <meta name="robots" content="${robots}">
  <meta name="geo.region" content="IN-AS">
  <meta name="geo.placename" content="Mayong, Morigaon, Assam">
  <link rel="canonical" href="${canonical}">
  ${hi ? '<meta name="google" content="notranslate">' : ''}
  ${hreflang}

  <meta property="og:type" content="${kind === 'article' ? 'article' : 'website'}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:locale" content="${hi ? SITE.altLocale : SITE.locale}">
  ${!hi && twin ? `<meta property="og:locale:alternate" content="${SITE.altLocale}">` : ''}
  <meta property="og:title" content="${page.title}">
  <meta property="og:description" content="${page.desc}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:width" content="${SITE.ogWidth}">
  <meta property="og:image:height" content="${SITE.ogHeight}">
  <meta property="og:image:alt" content="${escAttr(SITE.name)} | Mayong &amp; Kamakhya Tradition, Assam">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${page.title}">
  <meta name="twitter:description" content="${page.desc}">
  <meta name="twitter:image" content="${og}">

  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/favicon.png" sizes="48x48">
  <link rel="icon" type="image/png" href="/favicon-48.png" sizes="48x48">
  <link rel="icon" type="image/png" href="/favicon-192.png" sizes="192x192">
  <link rel="apple-touch-icon" href="/favicon-192.png">
  <link rel="manifest" href="/manifest.json">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="${fontCss}" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="${fontCss}"></noscript>

  <link rel="stylesheet" href="/css/style.css">

${UI.schemaFor(page.slug, kind)}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
${UI.header(page.slug)}

<div id="main">
${RENDERERS[kind](page)}
</div>

${UI.footer(page.slug)}

  <script src="/js/script.js" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
function notFound() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page not found | ${SITE.name}</title>
  <meta name="description" content="That page does not exist. Reach Deepak Tantrik, a traditional practitioner in Mayong and Guwahati, Assam, on +91 9706801250 or visit a main page.">
  <meta name="theme-color" content="${SITE.theme}">
  <meta name="robots" content="noindex, follow">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/favicon.png" sizes="48x48">
  <link rel="icon" type="image/png" href="/favicon-48.png" sizes="48x48">
  <link rel="icon" type="image/png" href="/favicon-192.png" sizes="192x192">
  <link rel="apple-touch-icon" href="/favicon-192.png">
  <link rel="manifest" href="/manifest.json">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="${SITE.fontCss}" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="${SITE.fontCss}"></noscript>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
${UI.header('404')}
<div id="main">
${notFoundPage()}
</div>
${UI.footer('404')}
  <script src="/js/script.js" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// sitemap. Canonical URLs only. /index.html NEVER appears - v3 listed both and
// submitted a URL that Cloudflare 307-redirects, which is a Search Console
// "Redirect error" (see ai_build_postmortem.md section 2).
//
// Called with UI.indexablePages(), not UI.allPages(). A noindex page listed in
// a sitemap is a contradiction, and a sitemap is a stronger and more explicit
// index request than a meta robots tag, so the safe resolution is to leave the
// page out entirely. verify.js section 3 asserts both directions of that.
// ---------------------------------------------------------------------------
function sitemap(pages) {
  const urls = pages
    .map((p) => {
      const alts = [];
      const hi = UI.isHi(p.slug);
      const self = SITE.url(p.slug);
      // twinOf() is direction-dependent: asked for "hi/about" it answers with
      // the ENGLISH URL, because "the twin of this page" means "the same page
      // in the other language". So on a Hindi entry, `twin` is the en target,
      // never the hi one. Reading it straight into hreflang="hi" therefore
      // pointed every Hindi entry back at its English page - which is how
      // /hi/about ended up declaring hreflang="hi" href="/about". head() gets
      // this right by branching on `hi`; this must branch identically.
      const twin = UI.twinOf(p.slug);
      const enSelf = hi ? SITE.url(p.slug.slice(3)) : self;
      const hiSelf = hi ? self : twin;
      const lastmod = p.dateModified || gitLastModified();
      alts.push(`    <xhtml:link rel="alternate" hreflang="en" href="${enSelf}"/>`);
      // Omitted entirely, never emitted pointing at a 404, when there is no
      // Hindi translation. See AGENTS.md: a hi alternate to a nonexistent page
      // is the bug this whole guard exists to prevent.
      if (hiSelf) alts.push(`    <xhtml:link rel="alternate" hreflang="hi" href="${hiSelf}"/>`);
      alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enSelf}"/>`);
      return `  <url>
    <loc>${self}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
${alts.join('\n')}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

const robots = () => `User-agent: *
Allow: /
Allow: /css/
Allow: /js/
Allow: /images/

Sitemap: ${SITE.url('sitemap.xml')}
`;

const manifest = () =>
  JSON.stringify(
    {
      name: `${SITE.name} - Traditional Practitioner in Mayong and Guwahati`,
      short_name: SITE.name,
      description: 'Deepak Tantrik, a traditional practitioner from Mayong serving Kamakhya and Guwahati, Assam. Call or WhatsApp +91 9706801250.',
      icons: [
        { src: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
        { src: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      ],
      start_url: '/',
      scope: '/',
      display: 'browser',
      lang: 'en',
      theme_color: SITE.theme,
      background_color: SITE.theme,
    },
    null,
    2
  ) + '\n';

// ---------------------------------------------------------------------------
// _redirects.
//
// Cloudflare Pages serves "/about" from "about.html" AND "/about.html" from
// "about.html" with a 200 by default, so both URLs are reachable. Without an
// explicit hop Google can index the .html form as a separate URL, which
// duplicates the page and splits its signals. Every .html path therefore
// 301s to its clean URL.
//
// The rules are ENUMERATED rather than written as a splat. Cloudflare's splat
// cannot strip a filename suffix, and an unparseable line makes Cloudflare
// reject the whole file.
// ---------------------------------------------------------------------------
function redirects(pages) {
  const rules = [
    '# Cloudflare Pages redirects. Clean URLs are canonical; the .html hop is a 301.',
    '# Generated by build.js - do not hand-edit.',
    '',
  ];
  const seen = new Set();
  const add = (from, to) => {
    if (seen.has(from)) return;
    seen.add(from);
    rules.push(`${from}\t${to}\t301`);
  };
  for (const p of pages) {
    const clean = p.slug === '' ? '/' : '/' + p.slug;
    add('/' + p.file + '.html', clean);
  }

  // Merged service categories: three former service pages were folded into the
  // services hub. The English and Hindi clean and .html forms all 301 there.
  for (const slug of ['business-problem-solution', 'childless-problem-solution', 'evil-eye-removal']) {
    add('/' + slug, '/services');
    add('/' + slug + '.html', '/services');
    add('/hi/' + slug, '/hi/services');
    add('/hi/' + slug + '.html', '/hi/services');
  }

  // Dead URLs that were once linked from the live site. Search Console reports
  // them as "Not found (404)" and will keep reporting them until it re-crawls
  // and sees something other than a 404. A 301 is the accurate answer: these
  // paths were genuinely published, Googlebot genuinely followed them, and
  // each one has a real page to stand in for it.
  //
  //   /bn/*   The v3 build shipped a "Bengali" entry in the language menu on
  //           EVERY page (commits 5bc6312..c4a8344). No /bn/ page was ever
  //           built, so every visitor who picked it hit a 404. Hindi is the
  //           site's only real second language, so it is the correct target.
  //
  //   /hi/<slug>   The v4 build (0fd5a88..cbfa30e) built the visible language
  //           switcher as '/hi/' + slug for EVERY English page, including the
  //           five guides that have hasHi:false and therefore no Hindi twin.
  //           Five hard 404s, shipped live for three commits. The English
  //           guide is the same content, so it is the correct target.
  add('/bn/', '/hi/');
  add('/bn/index.html', '/hi/');
  add('/bn.html', '/hi/');
  add('/hi/bn/', '/hi/');

  for (const p of pages) {
    if (UI.isHi(p.slug)) continue;
    if (UI.twinOf(p.slug)) continue; // a real Hindi page exists; it 301s already
    const clean = '/' + p.slug;
    add('/hi/' + p.slug, clean);
    add('/hi/' + p.file + '.html', clean);
  }

  rules.push('');
  return rules.join('\n');
}

// ---------------------------------------------------------------------------
function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}

function write(rel, content) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  return Buffer.byteLength(content, 'utf8');
}

function copyToPublic() {
  // Clean public directory
  if (fs.existsSync(PUBLIC_DIR)) {
    fs.rmSync(PUBLIC_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  // Files/directories to copy from root to public
  const toCopy = [
    // HTML files (including hi/)
    { src: 'hi', dest: 'hi', isDir: true },
    // Root HTML files
    { src: '404.html', dest: '404.html', isDir: false },
    { src: 'index.html', dest: 'index.html', isDir: false },
    { src: 'about.html', dest: 'about.html', isDir: false },
    { src: 'best-tantrik-mayong.html', dest: 'best-tantrik-mayong.html', isDir: false },
    { src: 'black-magic-removal-kamakhya.html', dest: 'black-magic-removal-kamakhya.html', isDir: false },
    { src: 'contact.html', dest: 'contact.html', isDir: false },
    { src: 'disclaimer.html', dest: 'disclaimer.html', isDir: false },
    { src: 'history-of-mayong-black-magic-assam.html', dest: 'history-of-mayong-black-magic-assam.html', isDir: false },
    { src: 'husband-wife-dispute-mayong.html', dest: 'husband-wife-dispute-mayong.html', isDir: false },
    { src: 'kundli-consultation.html', dest: 'kundli-consultation.html', isDir: false },
    { src: 'love-problem-solution-kamakhya.html', dest: 'love-problem-solution-kamakhya.html', isDir: false },
    { src: 'privacy-policy.html', dest: 'privacy-policy.html', isDir: false },
    { src: 'real-tantrik-astrologer-assam.html', dest: 'real-tantrik-astrologer-assam.html', isDir: false },
    { src: 'services.html', dest: 'services.html', isDir: false },
    { src: 'tantrik-baba-guwahati.html', dest: 'tantrik-baba-guwahati.html', isDir: false },
    { src: 'terms.html', dest: 'terms.html', isDir: false },
    { src: 'vashikaran-specialist-mayong.html', dest: 'vashikaran-specialist-mayong.html', isDir: false },
    { src: 'verify.html', dest: 'verify.html', isDir: false },
    // Assets
    { src: 'css', dest: 'css', isDir: true },
    { src: 'js', dest: 'js', isDir: true },
    { src: 'images/logo.png', dest: 'images/logo.png', isDir: false },
    { src: 'images/og-cover.jpg', dest: 'images/og-cover.jpg', isDir: false },
    // Favicons
    { src: 'favicon.ico', dest: 'favicon.ico', isDir: false },
    { src: 'favicon.png', dest: 'favicon.png', isDir: false },
    { src: 'favicon-48.png', dest: 'favicon-48.png', isDir: false },
    { src: 'favicon-192.png', dest: 'favicon-192.png', isDir: false },
    // Config files
    { src: 'manifest.json', dest: 'manifest.json', isDir: false },
    { src: 'robots.txt', dest: 'robots.txt', isDir: false },
    { src: 'sitemap.xml', dest: 'sitemap.xml', isDir: false },
    { src: '_redirects', dest: '_redirects', isDir: false },
    { src: '_headers', dest: '_headers', isDir: false },
  ];

  for (const item of toCopy) {
    const srcPath = path.join(ROOT, item.src);
    const destPath = path.join(PUBLIC_DIR, item.dest);
    if (!fs.existsSync(srcPath)) continue;
    if (item.isDir) {
      fs.cpSync(srcPath, destPath, { recursive: true });
    } else {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  const pages = UI.allPages();
  const indexable = UI.indexablePages();
  const noindex = pages.filter((p) => p.noindex);
  const written = [];

  // Clear previously generated output so a removed page cannot linger.
  for (const f of fs.readdirSync(ROOT)) {
    if (f.endsWith('.html') && f !== '_headers') fs.unlinkSync(path.join(ROOT, f));
  }
  rmrf(path.join(ROOT, 'hi'));

  for (const p of pages) {
    const found = UI.sourceFor(p.slug);
    if (!found) throw new Error(`no source object for slug "${p.slug}"`);
    written.push([`${p.file}.html`, write(`${p.file}.html`, head(p, found.kind))]);
  }
  written.push(['404.html', write('404.html', notFound())]);
  // indexable, NOT pages. See the note on sitemap() above.
  written.push(['sitemap.xml', write('sitemap.xml', sitemap(indexable))]);
  written.push(['robots.txt', write('robots.txt', robots())]);
  written.push(['manifest.json', write('manifest.json', manifest())]);
  // _redirects covers EVERY page including the noindex ones, so /terms.html
  // still 301s to /terms and the .html form can never be indexed separately.
  written.push(['_redirects', write('_redirects', redirects(pages))]);

  const total = written.reduce((a, [, b]) => a + b, 0);
  console.log(`build: ${pages.length} pages + 404 + sitemap + robots + manifest`);
  console.log(`  sitemap entries  : ${indexable.length}  (${noindex.length} noindex page(s) excluded)`);
  console.log(`  noindex pages    : ${noindex.map((p) => '/' + p.slug).join(', ') || 'none'}`);
  console.log(`  english pages    : ${pages.filter((p) => !p.slug.startsWith('hi/')).length}`);
  console.log(`  hindi pages      : ${pages.filter((p) => p.slug.startsWith('hi/')).length}`);
  console.log(`  total html       : ${(total / 1024).toFixed(1)} KB`);
  const big = written.filter(([, b]) => b > 90 * 1024);
  if (big.length) console.log(`  WARNING over 90KB: ${big.map(([n, b]) => `${n} ${(b / 1024).toFixed(0)}KB`).join(', ')}`);

  copyToPublic();
  console.log(`  public/ directory created with ${fs.readdirSync(PUBLIC_DIR).length} top-level entries`);
}

if (require.main === module) main();
module.exports = { head, notFound, sitemap, robots, manifest, redirects, BUILD_DATE };

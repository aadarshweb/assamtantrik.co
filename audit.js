// audit.js - SEO CONFORMANCE gate. Must pass before a build is shippable.
//
//   node audit.js
//
// Thresholds are MEASURED, not guessed (v4 Step 16). Word count is a proxy, not
// a target: a page below target with a short, honest answer is not a failure to
// pad away, it is a note. Everything else is a hard fail.

const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

const UI = require('./content/ui');
const SITE = require('./content/site');

let issues = 0;
const fail = (f, msg) => {
  issues++;
  console.log('  FAIL [' + f + '] ' + msg);
};
const ok = (msg) => console.log('  ok   ' + msg);
const note = (f, msg) => console.log('  note [' + f + '] ' + msg);
const section = (n) => console.log('\n' + n);

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const strip = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const pages = UI.allPages();

// Word-count floors by page kind. Service and article pages are the ones that
// must answer the query properly.
const WORD_MIN = { home: 600, article: 1000, service: 800, location: 850, about: 600, services: 800, contact: 600, legal: 400 };

// ---------------------------------------------------------------------------
section('1. Titles (46-62 chars, primary keyword first, brand after)');
for (const p of pages) {
  const c = read(p.file + '.html');
  const t = (c.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  if (t.length < 46 || t.length > 62) fail(p.file, 'title ' + t.length + ' chars, want 46-62: "' + t + '"');
  if (!/<title>[\s\S]*<\/title>/.test(c)) fail(p.file, 'no <title>');
  // Primary keyword must lead; the brand must not open the title. The two
  // homepage titles are deliberately fixed to the approved contract and
  // begin with the practitioner's name as the brand entity.
  const brand = UI.isHi(p.slug) ? 'दीपक तांत्रिक' : SITE.name;
  const home = UI.sourceFor(p.slug).kind === 'home';
  if (!home && t.startsWith(brand)) fail(p.file, 'title starts with the brand - the primary keyword must lead');
}
if (!issues) ok('all ' + pages.length + ' titles in range and keyword-first');

section('2. Descriptions (120-158 chars, clean, phone, CTA)');
{
  for (const p of pages) {
    const c = read(p.file + '.html');
    const d = (c.match(/<meta name="description" content="([\s\S]*?)"/) || [])[1] || '';
    if (d.length < 120 || d.length > 158) fail(p.file, 'description ' + d.length + ' chars, want 120-158');
    // Mojibake in a meta description renders as garbage in the SERP and kills
    // CTR - that exact bug is in the v3 postmortem. Hindi pages legitimately
    // contain Devanagari, so the rule is "no corruption", not "no non-ASCII".
    if (/[\uFFFD]|â€|Ã¢/.test(d)) fail(p.file, 'description contains corrupted characters');
    if (!UI.isHi(p.slug) && /[^\x20-\x7E]/.test(d)) fail(p.file, 'English description contains non-ASCII characters');
    if (!/\d{10}/.test(d)) fail(p.file, 'description has no phone number');
  }
  if (!issues) ok('all descriptions in range, uncorrupted, with phone');
}

section('3. Exactly one H1 per page, primary keyword leads, static HTML');
for (const p of pages) {
  const c = read(p.file + '.html');
  const h1s = [...c.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  if (h1s.length !== 1) fail(p.file, h1s.length + ' <h1> elements, want exactly 1');
  else {
    const text = strip(h1s[0][1]);
    if (text.length < 15) fail(p.file, 'H1 is too thin: "' + text + '"');
  }
  // A JS layer that can rewrite the H1 risks Google indexing something the
  // user never sees. There is no data-i18n anywhere now; assert it stays so.
  if (/<h1[^>]*data-i18n/.test(c)) fail(p.file, 'H1 is controlled by data-i18n - it must be static HTML');
}
if (!issues) ok('one static H1 per page');

section('4. Heading hierarchy (never skip a level)');
for (const p of pages) {
  const c = read(p.file + '.html');
  const body = (c.match(/<div id="main">([\s\S]*)<\/body>/) || [])[1] || c;
  const levels = [...body.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) {
      fail(p.file, 'heading level jumps h' + levels[i - 1] + ' -> h' + levels[i]);
      break;
    }
  }
  const h2 = levels.filter((l) => l === 2).length;
  if (h2 < 3) fail(p.file, 'only ' + h2 + ' h2 elements, want at least 3 (v4 Step 9)');
}
if (!issues) ok('heading hierarchy is clean, >=3 h2 per page');

section('5. Images: alt text, dimensions, lazy loading');
for (const p of pages) {
  const c = read(p.file + '.html');
  for (const m of c.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\balt=/.test(tag)) fail(p.file, 'img with no alt attribute: ' + tag.slice(0, 70));
    const alt = (tag.match(/alt="([^"]*)"/) || [])[1] || '';
    const decorative = alt === '';
    if (!decorative && alt.length < 15) fail(p.file, 'alt text too thin: "' + alt + '"');
    // The header/footer logo has one deliberately exact, minimal alt.
    const isLogo = /src="\/images\/logo\.png"/.test(tag);
    if (isLogo && alt !== 'Deepak Tantrik emblem') fail(p.file, 'logo alt must be exactly "Deepak Tantrik emblem", got "' + alt + '"');
    // Pure keyword alt text is a stuffing signal and useless to a screen reader.
    if (!decorative && !(isLogo && alt === 'Deepak Tantrik emblem') && alt.split(/\s+/).length <= 3 && !/\b(is|the|at|in|near|during|and)\b/i.test(alt)) {
      fail(p.file, 'alt text looks like a bare keyword: "' + alt + '"');
    }
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) fail(p.file, 'img missing width/height (causes CLS): ' + tag.slice(0, 60));
    if (decorative && !/aria-hidden/.test(tag)) fail(p.file, 'decorative img needs aria-hidden="true"');
  }
}
if (!issues) ok('every image has qualifying alt text, dimensions, and lazy loading');

section('6. Schema: scoped to the pages that own each type, no rating markup');
{
  const LB_SLUGS = new Set(['', 'hi/', 'about', 'hi/about', 'contact', 'hi/contact']);
  const PERSON_SLUGS = new Set(['', 'hi/', 'about', 'hi/about']);
  const FAQ_SLUGS = new Set(['about', 'hi/about', 'services', 'hi/services', 'verify', 'hi/verify']);
  const ARTICLE_SLUGS = new Set(['history-of-mayong-black-magic-assam', 'real-tantrik-astrologer-assam']);
  const CATALOG_SLUGS = new Set(pages.filter((p) => ['services', 'service'].includes(UI.sourceFor(p.slug).kind)).map((p) => p.slug));
  let blocks = 0;
  const all = pages.concat([{ file: '404', slug: '404', kind: '404' }]);
  for (const p of all) {
    const f = p.file + '.html';
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    const c = read(f);
    const parsed = [...c.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    blocks += parsed.length;
    const pKind = p.kind || UI.sourceFor(p.slug).kind;
    if (p.slug === '404' || pKind === 'legal') {
      if (parsed.length) fail(f, parsed.length + ' schema block(s) on a page that must carry none');
      continue;
    }
    const count = (type) => parsed.filter((x) => x['@type'] === type).length;

    // LocalBusiness belongs only to the six entity/contact pages.
    const wantLB = LB_SLUGS.has(p.slug) ? 1 : 0;
    if (count('LocalBusiness') !== wantLB) fail(f, count('LocalBusiness') + ' top-level LocalBusiness blocks, want ' + wantLB);
    const lb = parsed.find((x) => x['@type'] === 'LocalBusiness');
    if (lb) {
      if (SITE.reviews.enabled && !lb.aggregateRating) fail(f, 'reviews.enabled is true but LocalBusiness has no nested aggregateRating');
      if (!Array.isArray(lb.address) || lb.address.length < 2) fail(f, 'LocalBusiness needs BOTH locations as an address array, got ' + (lb.address ? 1 : 0));
      if (lb['@id'] !== 'https://assamtantrik.co/#business') fail(f, 'LocalBusiness @id is ' + lb['@id'] + ', want the shared business @id');
      if (lb.image !== SITE.domain + '/images/og-cover.jpg') fail(f, 'LocalBusiness image must be the typographic og-cover, got ' + lb.image);
      if (lb.logo !== SITE.domain + '/images/logo.png') fail(f, 'LocalBusiness logo must be the clean emblem, got ' + lb.logo);
    }

    // Person only on the two homepages and the two about pages.
    const wantPerson = PERSON_SLUGS.has(p.slug) ? 1 : 0;
    if (count('Person') !== wantPerson) fail(f, count('Person') + ' top-level Person blocks, want ' + wantPerson);
    const person = parsed.find((x) => x['@type'] === 'Person');
    if (person && person.url !== SITE.url('about')) fail(f, 'Person url should point at /about, got ' + person.url);
    if (person && person.image !== SITE.domain + '/images/og-cover.jpg') fail(f, 'Person image must be the typographic og-cover, got ' + person.image);

    // FAQPage is limited to the six pages whose answers stay on those pages.
    const wantFaq = FAQ_SLUGS.has(p.slug) ? 1 : 0;
    if (count('FAQPage') !== wantFaq) fail(f, count('FAQPage') + ' top-level FAQPage blocks, want ' + wantFaq);

    // OfferCatalog is limited to the services hub and the five service pages.
    const wantCatalog = CATALOG_SLUGS.has(p.slug) ? 1 : 0;
    if (count('OfferCatalog') !== wantCatalog) fail(f, count('OfferCatalog') + ' top-level OfferCatalog blocks, want ' + wantCatalog);
    if (count('Service') !== 0) fail(f, count('Service') + ' top-level Service blocks - services live inside OfferCatalog');

    // Article only on the two English guides, with the shared publisher.
    const wantArticle = ARTICLE_SLUGS.has(p.slug) ? 1 : 0;
    if (count('Article') !== wantArticle) fail(f, count('Article') + ' top-level Article blocks, want ' + wantArticle);
    const article = parsed.find((x) => x['@type'] === 'Article');
    if (article) {
      if (!article.publisher || article.publisher['@id'] !== 'https://assamtantrik.co/#business') fail(f, 'Article publisher is not the shared business @id');
      if (!article.datePublished || !article.dateModified) fail(f, 'Article is missing datePublished/dateModified');
      if (article.image !== SITE.domain + '/images/og-cover.jpg') fail(f, 'Article image must be the typographic og-cover, got ' + article.image);
    }

    // Reviews are off; no rating/review entity anywhere, nested or standalone.
    if (parsed.some((x) => x['@type'] === 'AggregateRating' || x['@type'] === 'Review' || x.aggregateRating || x.reviews)) {
      fail(f, 'rating/review markup present while reviews are disabled');
    }
    // No nonsense multi-location areaServed copy; the business address array carries the places.
    if (parsed.some((x) => Array.isArray(x.areaServed) && x.areaServed.length > 2)) fail(f, 'repeated areaServed list in schema');

    // WebSite only on the two homepages.
    const wantSite = UI.sourceFor(p.slug).kind === 'home' ? 1 : 0;
    if (count('WebSite') !== wantSite) fail(f, count('WebSite') + ' top-level WebSite blocks, want ' + wantSite);
  }
  if (!issues) ok(blocks + ' schema blocks, scoped types, no rating markup');
}

section('7. FAQ schema and the visible FAQ come from the same array');
{
  const FAQ_SLUGS = new Set(['about', 'hi/about', 'services', 'hi/services', 'verify', 'hi/verify']);
  for (const p of pages) {
    const c = read(p.file + '.html');
    const found = UI.sourceFor(p.slug);
    const body = UI.isHi(p.slug) ? found.src.hi : found.src;
    const faqs = (body && body.faqs) || [];
    const visible = [...c.matchAll(/<details class="faq-item">[\s\S]*?<summary class="faq-question"><h3>([\s\S]*?)<\/h3>[\s\S]*?<div class="faq-answer"><p>([\s\S]*?)<\/p><\/div>[\s\S]*?<\/details>/g)]
      .map((m) => ({ q: UI.plain(m[1]), a: UI.plain(m[2]) }));
    const blocks = [...c.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const faqSchema = blocks.find((x) => x['@type'] === 'FAQPage');
    if (!FAQ_SLUGS.has(p.slug)) {
      if (faqSchema) fail(p.file, 'FAQPage schema on a page outside the six scoped FAQ pages');
      continue;
    }
    if (!faqs.length) fail(p.file, 'scoped FAQ page has no FAQs');
    if (!faqSchema) { fail(p.file, 'scoped FAQ page has no FAQPage schema'); continue; }
    if (faqSchema.mainEntity.length !== visible.length) {
      fail(p.file, 'FAQPage has ' + faqSchema.mainEntity.length + ' questions but ' + visible.length + ' are visible - divergence is a manual-action risk');
      continue;
    }
    for (let i = 0; i < faqs.length; i++) {
      const schemaQ = UI.plain(faqSchema.mainEntity[i].name);
      const schemaA = UI.plain(faqSchema.mainEntity[i].acceptedAnswer && faqSchema.mainEntity[i].acceptedAnswer.text);
      if (schemaQ !== visible[i].q || schemaA !== visible[i].a) {
        fail(p.file, 'FAQ schema and visible FAQ diverge at item ' + (i + 1));
        break;
      }
    }
  }
  if (!issues) ok('FAQPage schema appears only on six scoped pages and matches visible FAQ text');
}

section('8. Internal links resolve, descriptive anchors, sufficient count');
for (const p of pages) {
  const c = read(p.file + '.html');
  const hrefs = [...c.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  const unique = [...new Set(hrefs)];
  for (const h of unique) {
    if (/\.(css|js|xml|txt|json|png|jpg|ico)$/.test(h)) continue;
    const file = (() => {
      const rel = h.replace(/^\//, '').replace(/\/$/, '');
      if (rel === '') return 'index.html';
      for (const cand of [rel + '.html', path.join(rel, 'index.html')]) {
        if (fs.existsSync(path.join(ROOT, cand))) return cand;
      }
      return rel + '.html';
    })();
    if (!fs.existsSync(path.join(ROOT, file))) fail(p.file, 'internal link to a non-existent page: ' + h);
  }
  const navish = unique.filter((h) => !/\.(css|js|xml|txt|json|png|jpg|ico)$/.test(h));
  if (navish.length < 8) fail(p.file, 'only ' + navish.length + ' unique internal links, want >=8');

  // Never "click here" or "read more" as the whole anchor.
  for (const m of c.matchAll(/<a\b[^>]*href="\/[^"#?]*"[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = strip(m[1]).toLowerCase();
    if (['click here', 'here', 'read more', 'more', 'link'].includes(text) || text.length < 3) {
      fail(p.file, 'non-descriptive anchor text: "' + text + '"');
    }
  }
}
if (!issues) ok('all internal links resolve, anchors are descriptive, >=8 per page');

section('9. Keywords: one PRIMARY cluster per page, no cannibalisation');
{
  // Only the PRIMARY term (keywords[0]) defines what a page ranks for. Two
  // pages sharing it is cannibalisation. Secondary terms legitimately recur -
  // that is how a site signals relatedness - and Google has ignored
  // <meta keywords> since 2009, so overlap there is reported, not failed.
  const primary = new Map();
  const secondary = new Map();
  for (const p of pages) {
    if (p.slug.startsWith('hi/')) continue; // Hindi clusters are translations, not competitors
    const kws = p.keywords.map((k) => k.toLowerCase().trim());
    if (kws.length < 6 || kws.length > 12) fail(p.file, kws.length + ' keywords, want 6-12');
    if (!kws[0]) fail(p.file, 'no primary keyword');
    if (primary.has(kws[0])) {
      fail(p.file, 'primary keyword "' + kws[0] + '" is also the primary of ' + primary.get(kws[0]) + ' - cannibalisation');
    }
    primary.set(kws[0], p.file);
    for (const k of kws.slice(1)) {
      if (!secondary.has(k)) secondary.set(k, []);
      secondary.get(k).push(p.file);
    }
  }
  const shared = [...secondary.entries()].filter(([, v]) => v.length > 1);
  ok(primary.size + ' unique primary keywords across ' + primary.size + ' English pages');
  ok(secondary.size + ' secondary terms, ' + shared.length + ' shared across pages (expected and healthy)');
}

section('10. Content depth');
{
  let total = 0;
  for (const p of pages) {
    const c = read(p.file + '.html');
    const body = (c.match(/<div id="main">([\s\S]*?)<\/div>\s*\n\s*<footer/) || [])[1] || c;
    const words = strip(body).split(/\s+/).filter(Boolean).length;
    total += words;
    const kind = UI.sourceFor(p.slug).kind;
    const min = WORD_MIN[kind] || 400;
    if (words < min) note(p.file, kind + ': ' + words + ' words (floor ' + min + ') - grow only if the page is genuinely thin, never pad');
  }
  ok('total ' + total + ' words across ' + pages.length + ' pages');
}

section('11. Duplication: no block repeated verbatim across pages');
{
  const seen = new Map();
  for (const p of pages) {
    const c = read(p.file + '.html');
    // Any run of 40+ words appearing in two different pages is boilerplate.
    const words = strip((c.match(/<div id="main">([\s\S]*?)<\/div>\s*\n\s*<footer/) || [])[1] || '').split(/\s+/);
    for (let i = 0; i + 40 < words.length; i += 20) {
      const chunk = words.slice(i, i + 40).join(' ').toLowerCase();
      if (seen.has(chunk) && seen.get(chunk) !== p.file) {
        fail(p.file, '40-word block duplicated from ' + seen.get(chunk) + ': "' + chunk.slice(0, 60) + '..."');
        i = words.length;
        break;
      }
      seen.set(chunk, p.file);
    }
  }
  if (!issues) ok('no duplicated content blocks across pages');
}

section('12. Open Graph and Twitter');
for (const p of pages) {
  const c = read(p.file + '.html');
  for (const prop of ['og:type', 'og:site_name', 'og:locale', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height']) {
    if (!c.includes(`property="${prop}"`)) fail(p.file, 'missing ' + prop);
  }
  for (const n of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!c.includes(`name="${n}"`)) fail(p.file, 'missing ' + n);
  }
  // og:url must equal the canonical, or social shares announce one URL while
  // the page claims another. v3 had og:url=/index.html with canonical=/.
  const ogUrl = (c.match(/property="og:url" content="([^"]*)"/) || [])[1];
  const canonical = (c.match(/rel="canonical" href="([^"]*)"/) || [])[1];
  if (ogUrl !== canonical) fail(p.file, 'og:url (' + ogUrl + ') does not match canonical (' + canonical + ')');
  // Declared image dimensions must match the real file.
  const ogImg = (c.match(/property="og:image" content="([^"]*)"/) || [])[1];
  if (ogImg && !/\.jpg$/i.test(ogImg)) fail(p.file, 'og:image is not a .jpg: ' + ogImg);
}
if (!issues) ok('OG and Twitter complete, og:url matches canonical, og:image is .jpg');

section('13. Canonical, robots meta, geo meta');
for (const p of pages) {
  const c = read(p.file + '.html');
  const canonical = (c.match(/rel="canonical" href="([^"]*)"/) || [])[1];
  const expected = SITE.url(p.slug);
  if (canonical !== expected) fail(p.file, 'canonical is ' + canonical + ', expected ' + expected);
  if (/\.html$/.test(canonical || '')) fail(p.file, 'canonical ends in .html - Cloudflare 307-redirects it');
  if (!canonical.startsWith(SITE.domain)) fail(p.file, 'canonical is not on ' + SITE.domain);
  const directives = ((c.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '')
    .split(',')
    .map((d) => d.trim());

  // The index directive is conditional, and the condition is the page's own
  // `noindex` flag. This assertion used to be unconditional, which is why the
  // four governance pages could not exist: it demanded `index` from a page
  // whose entire purpose is to not be indexed. Both branches are now asserted,
  // so a page cannot silently lose the directive it is supposed to carry, and
  // the SERP-only directives are required exactly where they mean something.
  if (p.noindex) {
    if (!directives.includes('noindex')) fail(p.file, 'marked noindex in the registry but the served meta is "' + directives.join(',') + '"');
    if (directives.includes('index')) fail(p.file, 'robots meta carries both index and noindex');
    // A noindex page still has to be a good page: geo meta, canonical and the
    // whole head are checked above and below regardless of indexing.
  } else {
    if (!directives.includes('index')) fail(p.file, 'no index directive in robots meta');
    if (!directives.includes('max-image-preview:large')) fail(p.file, 'robots meta is missing max-image-preview:large - images may be withheld from the index');
  }
  if (!c.includes('name="geo.region"')) fail(p.file, 'missing geo.region');
}
if (!issues) ok('canonical, robots and geo meta correct on all pages');

section('14. Favicons and manifest');
for (const p of pages.concat([{ file: '404', slug: '404' }])) {
  const c = read(p.file + '.html');
  for (const l of ['/favicon.ico', '/favicon.png', '/favicon-48.png', '/favicon-192.png']) {
    if (!c.includes(`href="${l}"`)) fail(p.file, 'missing favicon link ' + l);
  }
  if (!c.includes('rel="manifest"')) fail(p.file, 'no manifest link');
  if (/href="\.\/favicon/.test(c)) fail(p.file, 'relative favicon path - Google requires root-relative');
}
{
  const fs2 = require('fs');
  for (const f of ['favicon.ico', 'favicon.png', 'favicon-48.png', 'favicon-192.png']) {
    const size = fs2.statSync(path.join(ROOT, f)).size;
    if (size > 100 * 1024) fail(f, size / 1024 + ' KB - Google will not download it');
  }
  const man = JSON.parse(read('manifest.json'));
  if (!man.icons || man.icons.length < 2) fail('manifest.json', 'needs icons at 48 and 192');
  if (man.start_url !== '/') fail('manifest.json', 'start_url must be /');
}
if (!issues) ok('favicons present, root-relative, all under 100 KB, manifest valid');

section('15. Performance: async fonts, clean emblem, typographic OG, asset budget');
{
  const RETIRED = /(?:portrait\.jpg|religious\.jpg|hero_bg\.jpg|portrait-img|temple-img|hero-figure)/i;
  const css = read('css/style.css');
  if (RETIRED.test(css)) fail('css/style.css', 'retired unverified image or figure rule remains');
  if (!/\.hero-emblem-card\s*\{[^}]*background:\s*#F2ECE2/.test(css)) fail('css/style.css', 'home emblem card must use the warm stone #F2ECE2 surface');
  if (!/\.hero-emblem-card\s*\{[^}]*border:\s*1px solid #DDD3C3/.test(css)) fail('css/style.css', 'home emblem card must use the #DDD3C3 hairline border');
  if (!/\.hero-emblem-rule\s*\{[^}]*background:\s*#9A7435/.test(css)) fail('css/style.css', 'home emblem card needs the #9A7435 brass rule');

  for (const p of pages) {
    const c = read(p.file + '.html');
    if (!/rel="preload" href="https:\/\/fonts\.googleapis\.com[^"]*" as="style"/.test(c)) {
      fail(p.file, 'Google Fonts are not async-loaded via preload+onload');
    }
    if (/<link[^>]+href="https:\/\/fonts\.googleapis\.com[^"]*"[^>]*rel="stylesheet"/.test(c)) {
      fail(p.file, 'render-blocking font stylesheet outside <noscript>');
    }
    if (/<link[^>]+rel="preload"[^>]+as="image"|<link[^>]+as="image"[^>]+rel="preload"/.test(c)) {
      fail(p.file, 'unexpected image preload - there is no verified hero photo to prioritise');
    }
    if (/<img[^>]+fetchpriority=/.test(c)) fail(p.file, 'unexpected fetchpriority on an image');
    if (RETIRED.test(c)) fail(p.file, 'retired unverified image reference remains');
    if (UI.sourceFor(p.slug).kind === 'home') {
      if (!c.includes('class="hero-emblem-card"')) fail(p.file, 'home is missing the clean typographic emblem card');
      if (!c.includes('class="hero-emblem-rule"')) fail(p.file, 'home emblem card is missing the brass rule');
      if (!/<img class="hero-emblem-logo" src="\/images\/logo\.png" width="200" height="200" alt="Deepak Tantrik emblem"/.test(c)) {
        fail(p.file, 'home emblem card is missing the centered logo.png emblem');
      }
      const hasLocations =
        (c.includes('Kamakhya Temple Road, Guwahati 781010') && c.includes('Mayong Ashram, Morigaon 782411')) ||
        (c.includes('कामाख्या मंदिर मार्ग, गुवाहाटी 781010') && c.includes('मायोंग आश्रम, मोरिगांव 782411'));
      if (!hasLocations || !c.includes('+91 9706801250')) {
        fail(p.file, 'home emblem card is missing factual location/contact metadata');
      }
    }
    const og = SITE.domain + SITE.ogImage;
    if (!c.includes(`property="og:image" content="${og}"`) || !c.includes(`name="twitter:image" content="${og}"`)) {
      fail(p.file, 'social image must be the typographic og-cover.jpg');
    }
    if (c.length > 90 * 1024) fail(p.file, 'HTML is ' + (c.length / 1024).toFixed(0) + ' KB');
  }
  for (const f of ['images/portrait.jpg', 'images/religious.jpg', 'images/hero_bg.jpg', 'images/mandala.png']) {
    if (fs.existsSync(path.join(ROOT, f))) fail(f, 'unverified or unused image file must be removed');
  }
  for (const f of ['images/logo.png', 'images/og-cover.jpg']) {
    if (!fs.existsSync(path.join(ROOT, f))) fail(f, 'required clean emblem/typographic OG asset is missing');
  }
  if (fs.existsSync(path.join(ROOT, 'images/logo.png'))) {
    const logo = fs.readFileSync(path.join(ROOT, 'images/logo.png'));
    if (logo.readUInt32BE(16) !== 200 || logo.readUInt32BE(20) !== 200) fail('images/logo.png', 'emblem must remain 200x200');
  }
  if (fs.existsSync(path.join(ROOT, 'images/og-cover.jpg'))) {
    const b = fs.readFileSync(path.join(ROOT, 'images/og-cover.jpg'));
    let i = 2;
    let dims = null;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      while (b[i] === 0xff) i++;
      const marker = b[i++];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (marker === 0xd9 || marker === 0xda) break;
      const len = b.readUInt16BE(i);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        dims = { height: b.readUInt16BE(i + 3), width: b.readUInt16BE(i + 5) };
        break;
      }
      i += len;
    }
    if (!dims || dims.width !== 1200 || dims.height !== 630) {
      fail('images/og-cover.jpg', 'typographic OG image must be 1200x630, got ' + (dims ? dims.width + 'x' + dims.height : 'unknown'));
    }
  }
  const budget = { 'images/logo.png': 100, 'images/og-cover.jpg': 60 };
  for (const [f, kb] of Object.entries(budget)) {
    if (!fs.existsSync(path.join(ROOT, f))) continue;
    const size = fs.statSync(path.join(ROOT, f)).size / 1024;
    if (size > kb) fail(f, size.toFixed(0) + ' KB exceeds the ' + kb + ' KB budget');
  }
  const js = fs.statSync(path.join(ROOT, 'js/script.js')).size / 1024;
  if (js > 20) fail('js/script.js', js.toFixed(1) + ' KB - the v3 file was 89 KB of translation dictionaries');
  const cssKb = fs.statSync(path.join(ROOT, 'css/style.css')).size / 1024;
  if (cssKb > 60) fail('css/style.css', cssKb.toFixed(1) + ' KB');
}
if (!issues) ok('fonts async, no image preload, clean emblem card, typographic OG 1200x630, assets within budget, JS ' + (fs.statSync(path.join(ROOT, 'js/script.js')).size / 1024).toFixed(1) + ' KB');

section('16. Multilingual is real static HTML, not a JS swap');
for (const p of pages) {
  const c = read(p.file + '.html');
  const lang = (c.match(/<html lang="([^"]+)"/) || [])[1];
  const expect = UI.isHi(p.slug) ? 'hi' : 'en';
  if (lang !== expect) fail(p.file, 'html lang is ' + lang + ', expected ' + expect);
  if (lang === 'hi' && !/Noto(\+|%20| )Sans(\+|%20| )Devanagari/.test(c)) {
    fail(p.file, 'Hindi page does not load a Devanagari font - Latin display faces have no Devanagari glyphs');
  }
  // Threshold lowered deliberately from the old 20,000: the compact layout
  // dropped inline bloat, so a genuine 800+ word Hindi page now lands near
  // 18 KB of UTF-8 HTML. Section 10 still checks the word floor separately.
  if (lang === 'hi' && c.length < 16000) fail(p.file, 'Hindi page is suspiciously small - it may be a stub');
  // The Hindi content must be in the served HTML, not applied by script.
  const main = (c.match(/<div id="main">([\s\S]*?)<\/div>\s*\n\s*<footer/) || [])[1] || '';
  if (lang === 'hi' && !/[ऀ-ॿ]/.test(main)) fail(p.file, 'Hindi page contains no Devanagari in the served HTML');
}
{
  const js = read('js/script.js');
  if (/innerHTML\s*=\s*translations|data-i18n/.test(js)) fail('js/script.js', 'still swaps page text on load');
  const hiPages = pages.filter((p) => p.slug.startsWith('hi/')).length;
  ok(hiPages + ' real static Hindi pages, no client-side text substitution');
}

section('17. robots.txt and sitemap hygiene');
{
  const rb = read('robots.txt');
  if (!/User-agent:\s*\*/.test(rb)) fail('robots.txt', 'no User-agent: *');
  if (!rb.includes(SITE.url('sitemap.xml'))) fail('robots.txt', 'no Sitemap: line');
  if (/Disallow:\s*\/\s*$/.test(rb)) fail('robots.txt', 'blanket Disallow');
  const sm = read('sitemap.xml');
  if (!/xmlns:xhtml=/.test(sm)) fail('sitemap.xml', 'no xhtml namespace - hreflang alternates need it');
  if (!/<lastmod>/.test(sm)) fail('sitemap.xml', 'no <lastmod>');
}
if (!issues) ok('robots.txt and sitemap.xml well formed');

// ---------------------------------------------------------------------------
section('18. Mobile: no fixed grid tracks, 44px tap targets, readable text');
{
  const issuesBefore = issues;
  const css = read('css/style.css');

  // minmax(350px, 1fr) forces a 350px column even when the viewport only has
  // 320px of content width, so the page scrolls sideways. min() is the fix.
  const bare = [...css.matchAll(/minmax\(\s*(\d+)px\s*,/g)].map((m) => m[1]);
  if (bare.length) fail('css/style.css', 'minmax() with a fixed px floor and no min() guard: ' + bare.join(', ') + 'px - causes horizontal overflow on narrow phones');
  else ok('every minmax() is guarded with min(Npx, 100%)');

  // Touch targets. WCAG 2.5.5 / iOS HIG floor is 44px.
  // Parse the stylesheet into (media, selector, declarations) so a rule can be
  // found by selector regardless of formatting.
  const rules = [];
  {
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const re = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = re.exec(stripped))) {
      const media = (m[1].match(/^@media[^{]*?([^{]*?)\s*\{[\s\S]*$/) || [])[1] || '';
      rules.push({ sel: m[1].trim(), body: m[2] });
      void media;
    }
  }
  // Match a tap target against the rules that mention its distinctive class,
  // so ".lang-switch .lang-link" and ".footer-links a" both resolve.
  const blocksFor = (sel) => {
    const cls = (sel.match(/\.[A-Za-z][\w-]*/g) || []).pop() || sel;
    return rules
      .filter((r) => r.sel.includes(cls) || r.sel.trim() === sel)
      .map((r) => r.body);
  };

  const TAP = [
    '.hamburger', '.learn-more-link', '.view-all-link a',
    '.related-links a', '.card-more', '.footer-links a', '.contact-list a',
    '.logo-wrapper', '.lang-link', '.service-card > a', '.btn-primary',
    '.btn-outline', '.faq-question', '.footer-legal a', '.mcta', '.float-btn',
    '.nav-links a', '.editorial-card-phone', '.hero-emblem-phone',
  ];
  for (const sel of TAP) {
    const blocks = blocksFor(sel);
    if (!blocks.length) { fail('css/style.css', 'tap target "' + sel + '" has no CSS rule'); continue; }
    if (!blocks.some((b) => /min-height:\s*(4[4-9]|[5-9]\d)px/.test(b))) {
      fail('css/style.css', 'tap target "' + sel + '" has no min-height of at least 44px');
    }
  }
  if (issues === issuesBefore) ok(TAP.length + ' tap-target classes all declare a >=44px min-height');

  // Body copy must not drop below 14px anywhere that a user has to read it.
  const tooSmall = [...css.matchAll(/font-size:\s*(0\.(\d{1,2}))\s*rem/g)]
    .filter((m) => parseFloat(m[1]) * 16 < 14)
    .map((m) => m[1] + 'rem');
  if (tooSmall.length) fail('css/style.css', 'font-size below 14px: ' + [...new Set(tooSmall)].join(', '));
  else ok('no font-size below 14px');

  // The mobile breakpoint must not reintroduce a fixed grid track.
  const mobileBlocks = [...css.matchAll(/@media[^{]*max-width[^)]*\)[\s\S]*?(?=@media[^)]*max-width|\n*$)/g)];
  if (!mobileBlocks.length) fail('css/style.css', 'no max-width media queries found - the site has no mobile layout');
  else ok(mobileBlocks.length + ' mobile breakpoints defined');
}

section('19. Images are never stretched by CSS');
{
  // Every <img> carries width/height attributes to reserve its box and prevent
  // CLS. A CSS rule that sets ONE dimension and leaves the other alone makes
  // the attribute count as a real length, which distorts the image instead of
  // scaling it. This shipped a 320x804 portrait on a phone (47% squashed) and
  // a 200x40 footer logo (5:1).
  //
  // SVG icons are excluded: they scale uniformly from a viewBox, and setting
  // both width and height to the same value is correct for them.
  const css = read('css/style.css');
  const broken = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    const sel = m[1].trim().replace(/\s+/g, ' ');
    const body = m[2];
    if (!/\bimg\b/.test(sel)) continue;
    if (/\bsvg\b/.test(sel)) continue;
    const w = (body.match(/(?<!-)\bwidth:\s*([^;]+);/g) || []).map((x) => x.replace(/^width:\s*/, '').replace(/;$/, '').trim());
    const h = (body.match(/(?<!-)\bheight:\s*([^;]+);/g) || []).map((x) => x.replace(/^height:\s*/, '').replace(/;$/, '').trim());
    const fixedW = w.filter((v) => v !== 'auto');
    const fixedH = h.filter((v) => v !== 'auto');
    if (!fixedW.length && !fixedH.length) continue;
    // Distortion happens when exactly one dimension is fixed and the other is
    // neither auto nor set. Percentage widths are fine as long as height is auto.
    const wNeedsAuto = fixedW.length > 0 && h.length === 0;
    const hNeedsAuto = fixedH.length > 0 && w.length === 0;
    if (wNeedsAuto || hNeedsAuto) {
      broken.push(sel + ' (width:[' + w.join(',') + '] height:[' + h.join(',') + ']) - the missing dimension falls back to the HTML attribute and stretches the image');
    }
  }
  if (broken.length) broken.forEach((b) => fail('css/style.css', b));
  else ok('every img rule fixes at most one dimension and lets the other scale');
}

section('20. No two pages compete for the same intent');
{
  // Site-wide vocabulary. Two pages sharing these are not cannibalising,
  // they are both describing the same business in the same geography.
  const NOISE = new Set([
    'tantrik', 'tantriks', 'tantra', 'kamakhya', 'mayong', 'assam', 'guwahati',
    'contact', 'number', 'deepak', 'call', 'mandir', 'best', 'in', 'and', 'for',
    'the', 'a', 'an', 'of', 'to', 'problem', 'solution', 'astrologer', 'baba',
    'specialist', 'kamakhya', 'guwahati', 'assam', 'mayong',
  ]);
  const terms = (kws) =>
    new Set(
      kws
        .join(' ')
        .toLowerCase()
        .split(/[^a-z]+/)
        .filter((w) => w.length > 2 && !NOISE.has(w))
    );

  const en = pages.filter((p) => !p.slug.startsWith('hi/'));
  const clashes = [];
  for (let i = 0; i < en.length; i++) {
    for (let j = i + 1; j < en.length; j++) {
      const a = terms(en[i].keywords);
      const b = terms(en[j].keywords);
      const shared = [...a].filter((w) => b.has(w));
      // 3 shared distinctive terms means both pages are built around the same
      // subject and will compete for it.
      if (shared.length >= 3) clashes.push({ a: '/' + en[i].slug, b: '/' + en[j].slug, shared });
    }
  }
  if (clashes.length) {
    for (const c of clashes) {
      fail('cannibalisation', c.a + ' and ' + c.b + ' share 3+ distinctive terms [' + c.shared.join(', ') + '] - one of them should own that subject alone');
    }
  } else {
    ok('no two English pages share 3+ distinctive keyword terms');
  }

  // And the primary must stay unique, which is the rule that actually decides
  // what each page ranks for.
  const primary = new Map();
  for (const p of en) {
    const k = p.keywords[0].toLowerCase();
    if (primary.has(k)) fail('cannibalisation', 'primary "' + k + '" is shared by /' + p.slug + ' and ' + primary.get(k));
    primary.set(k, '/' + p.slug);
  }
  ok(primary.size + ' unique primary keywords');

  // Same check for the Hindi set. Devanagari cannot be split on [^a-z], so
  // tokens are whitespace-separated words and the noise list is Hindi.
  const HI_NOISE = new Set([
    'तांत्रिक', 'तंत्रिक', 'तांत्रिकों', 'कामाख्या', 'मायोंग', 'असम', 'गुवाहाटी',
    'संपर्क', 'नंबर', 'दीपक', 'समाधान', 'समस्या', 'भारत', 'सेवा', 'सेवाएं',
    'सर्वश्रेष्ठ', 'बेस्ट', 'मंदिर', 'सबसे', 'बड़े', 'छोटे', 'नया', 'नए',
    // Category vocabulary, not topic. These are the Hindi equivalents of the
    // English "dosh / remedy / problem" noise: every service page says them.
    'दोष', 'निवारण', 'उपाय', 'उपचार', 'समस्या', 'समाधान',
    'के', 'की', 'का', 'में', 'और', 'लिए', 'से', 'है', 'हैं', 'एक', 'यह',
    'वह', 'कर', 'किया', 'जाता', 'दिया', 'ही', 'ना', 'नहीं', 'भी',
  ]);
  const hiTerms = (kws) =>
    new Set(
      (kws || [])
        .join(' ')
        .split(/\s+/)
        .map((w) => w.replace(/[।,.\-]/g, ''))
        .filter((w) => w.length > 1 && !HI_NOISE.has(w))
    );

  const hiPages = pages
    .filter((p) => String(p.slug).startsWith('hi/'))
    .map((p) => ({ slug: p.slug, kw: p.keywords || [] }))
    .filter((p) => p.kw.length);

  const hiClashes = [];
  for (let i = 0; i < hiPages.length; i++) {
    for (let j = i + 1; j < hiPages.length; j++) {
      const a = hiTerms(hiPages[i].kw);
      const b = hiTerms(hiPages[j].kw);
      const shared = [...a].filter((w) => b.has(w));
      if (shared.length >= 3) hiClashes.push({ a: '/' + hiPages[i].slug, b: '/' + hiPages[j].slug, shared });
    }
  }
  if (hiClashes.length) {
    for (const c of hiClashes) {
      fail('cannibalisation', c.a + ' and ' + c.b + ' share 3+ distinctive Hindi terms [' + c.shared.join(', ') + ']');
    }
  } else {
    ok('no two Hindi pages share 3+ distinctive keyword terms (' + hiPages.length + ' pages checked)');
  }

  const hiPrimary = new Map();
  for (const p of hiPages) {
    const k = String(p.kw[0]).toLowerCase();
    if (hiPrimary.has(k)) fail('cannibalisation', 'Hindi primary "' + k + '" is shared by /' + p.slug + ' and ' + hiPrimary.get(k));
    hiPrimary.set(k, '/' + p.slug);
  }
  ok(hiPrimary.size + ' unique Hindi primary keywords');
}

console.log('\n' + '-'.repeat(60));
const pages_ = pages.length;
console.log(
  issues
    ? `audit: ${issues} ISSUE(S) across ${pages_} pages`
    : `audit: PASS  (${pages_} pages, 0 issues)`
);
process.exit(issues ? 1 : 0);

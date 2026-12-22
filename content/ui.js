// content/ui.js
// Shared components and the schema emitters.

const SITE = require('./site');
const SERVICES = require('./services');
const SERVICES_EXT = require('./services-extended');
const LOCATIONS = require('./locations');
const GUIDES = require('./guides');
const GUIDES_EXT = require('./guides-extended');
const CORE = require('./core');
const LEGAL = require('./legal');

const ALL_SERVICES = [...SERVICES, ...SERVICES_EXT];
const ALL_GUIDES = [...GUIDES, ...GUIDES_EXT];

// HTML entities only, never raw Unicode.
const GLYPH = {
  menu: '&#9776;',
  star: '&#9733;',
  arrow: '&rarr;',
  pin: '&#x1F4CD;',
  phone: '&#x1F4DE;',
  mail: '&#9993;',
  emDash: '&mdash;',
};

const ICONS = {
  heart: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  shield: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>',
  check: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
  users: '<path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>',
  star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
  sun: '<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 000-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 000-1.41.996.996 0 00-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 000-1.41.996.996 0 00-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>',
  briefcase: '<path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>',
};

const esc = (s) =>
  String(s)
    .replace(/&(?!#\d+;|#x[0-9a-fA-F]+;|amp;|lt;|gt;|quot;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const reallow = (s) =>
  s.replace(/&lt;(\/?strong|\/?em)&gt;/g, '<$1>');

const inlineFormat = (s) =>
  reallow(esc(String(s)).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>'));

// Rich visible copy: escape everything, then allow only:
//   - **bold** markdown
//   - authored <strong> and <em>
//   - safe internal/contact/external <a href="..."> anchors
function rich(s) {
  const anchors = [];
  const tokenised = String(s).replace(
    /<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
    (m, href, inner) => {
      if (!/^(\/(?!\/)|https:\/\/|tel:|mailto:)/i.test(href)) return m;
      anchors.push(`<a href="${esc(href)}">${inlineFormat(inner)}</a>`);
      return `\u0000${anchors.length - 1}\u0000`;
    }
  );
  let out = inlineFormat(tokenised);
  out = out.replace(/\u0000(\d+)\u0000/g, (m, i) => anchors[Number(i)]);
  return out;
}

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '-',
  ndash: '-',
  rarr: '->',
  larr: '<-',
  hellip: '...',
  copy: '(c)',
};

const decodeEntities = (s) =>
  String(s).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    const v = NAMED_ENTITIES[e.toLowerCase()];
    return v === undefined ? m : v;
  });

// Plain text for JSON-LD and schema fields: no tags, no entities, no markdown.
function plain(s) {
  return decodeEntities(
    String(s)
      .replace(/<[^>]*>/g, ' ')
      .replace(/\*\*/g, '')
  )
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const stars = (n = 5) => GLYPH.star.repeat(n);

// ---------------------------------------------------------------------------
// Page index: every generated page, in one place.
// ---------------------------------------------------------------------------
function allPages() {
  const list = [];
  const push = (src, kind) => {
    list.push({
      kind,
      slug: src.slug,
      file: src.file,
      noindex: src.noindex === true,
      title: src.title,
      desc: src.desc,
      h1: src.h1,
      keywords: src.keywords,
      priority: src.priority,
      changefreq: src.changefreq,
      hasHi: src.hasHi,
      hasEn: true,
      datePublished: src.datePublished,
      dateModified: src.dateModified,
    });
    if (src.hasHi) {
      list.push({
        kind: src.kind || kind,
        slug: 'hi/' + src.slug,
        file: 'hi/' + src.file,
        noindex: src.noindex === true,
        title: src.hi.title,
        desc: src.hi.desc,
        h1: src.hi.h1,
        keywords: src.hi.keywords,
        priority: src.priority,
        changefreq: src.changefreq,
        hasHi: false,
        hasEn: false,
        pair: 'en:' + src.slug,
        datePublished: src.datePublished,
        dateModified: src.dateModified,
      });
    }
  };

  push(CORE.home, 'home');
  push(CORE.about, 'default');
  push(CORE.servicesPage, 'default');
  push(CORE.contact, 'default');
  push(CORE.verify, 'default');
  ALL_SERVICES.forEach((s) => push(s, 'default'));
  LOCATIONS.forEach((l) => push(l, 'default'));
  ALL_GUIDES.forEach((g) => push(g, 'article'));
  LEGAL.forEach((p) => push(p, 'legal'));

  return list;
}

const indexablePages = () => allPages().filter((p) => !p.noindex);
const noindexPages = () => allPages().filter((p) => p.noindex);

function sourceFor(slug) {
  const plainSlug = slug.replace(/^hi\//, '');
  if (plainSlug === CORE.home.slug) return { kind: 'home', src: CORE.home };
  if (plainSlug === CORE.about.slug) return { kind: 'about', src: CORE.about };
  if (plainSlug === CORE.servicesPage.slug) return { kind: 'services', src: CORE.servicesPage };
  if (plainSlug === CORE.contact.slug) return { kind: 'contact', src: CORE.contact };
  if (plainSlug === CORE.verify.slug) return { kind: 'verify', src: CORE.verify };
  for (const s of ALL_SERVICES) if (s.slug === plainSlug) return { kind: 'service', src: s };
  for (const l of LOCATIONS) if (l.slug === plainSlug) return { kind: 'location', src: l };
  for (const g of ALL_GUIDES) if (g.slug === plainSlug) return { kind: 'article', src: g };
  for (const l of LEGAL) if (l.slug === plainSlug) return { kind: 'legal', src: l };
  return null;
}

const isHi = (slug) => slug.startsWith('hi/');
const L = (enPath) => (enPath === '/' ? '/hi/' : '/hi' + enPath);

function twinOf(slug) {
  if (isHi(slug)) {
    const en = slug.slice(3);
    const s = sourceFor(en);
    return s && s.src.hasHi ? SITE.url(en) : null;
  }
  const s = sourceFor(slug);
  return s && s.src.hasHi ? SITE.url('hi/' + slug) : null;
}

// ---------------------------------------------------------------------------
// SCHEMA EMITTERS. One @type per call, scoped to the pages that need it.
// ---------------------------------------------------------------------------
function cleanValue(v) {
  if (Array.isArray(v)) return v.map(cleanValue);
  if (v && typeof v === 'object') {
    const out = {};
    for (const k of Object.keys(v)) out[k] = cleanValue(v[k]);
    return out;
  }
  if (typeof v === 'string') return plain(v);
  return v;
}

const ld = (obj) =>
  '<script type="application/ld+json">\n' +
  JSON.stringify(cleanValue(obj), null, 2) +
  '\n</script>';

const LOCAL_BUSINESS_SLUGS = new Set(['', 'hi/', 'about', 'hi/about', 'contact', 'hi/contact']);
const PERSON_SLUGS = new Set(['', 'hi/', 'about', 'hi/about']);
const FAQ_SCHEMA_SLUGS = new Set(['about', 'hi/about', 'services', 'hi/services', 'verify', 'hi/verify']);
const ARTICLE_SLUGS = new Set(['history-of-mayong-black-magic-assam', 'real-tantrik-astrologer-assam']);

function schemaLocalBusiness() {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': SITE.ids.business,
    name: SITE.name,
    description: SITE.description,
    telephone: SITE.phone,
    email: SITE.email,
    url: SITE.url(''),
    image: SITE.domain + '/images/og-cover.jpg',
    logo: SITE.domain + '/images/logo.png',
    ...(SITE.sameAs && SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    address: SITE.addresses.map((a) => ({
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postal,
      addressCountry: a.country,
    })),
  });
}

function schemaWebSite() {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE.ids.website,
    name: SITE.name,
    url: SITE.url(''),
    description: SITE.description,
    inLanguage: ['en', 'hi'],
    publisher: { '@id': SITE.ids.business },
  });
}

function schemaPerson() {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': SITE.ids.person,
    name: SITE.name,
    jobTitle: SITE.jobTitle,
    description:
      'Deepak Tantrik is a traditional practitioner from Mayong, Assam, connected with the Kamakhya Temple tradition in Guwahati. He works from Mayong Ashram and the Kamakhya Temple Road office.',
    url: SITE.url('about'),
    image: SITE.domain + '/images/og-cover.jpg',
    telephone: SITE.phone,
    knowsAbout: SITE.knowsAbout,
    worksFor: { '@id': SITE.ids.business },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Guwahati',
      addressRegion: 'Assam',
      addressCountry: 'IN',
    },
  });
}

function schemaBreadcrumb(slug) {
  const found = sourceFor(slug);
  if (!found) return '';
  const s = found.src;
  const hi = isHi(slug);
  const body = hi && s.hi ? s.hi : s;
  const homeName = hi ? 'मुख्य पृष्ठ' : 'Home';
  const homeItem = hi ? SITE.url('hi/') : SITE.url('');
  const trail = [{ name: homeName, item: homeItem }];
  if (slug !== '' && slug !== 'hi/') {
    trail.push({ name: body.h1, item: SITE.url(slug) });
  }
  return ld({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: t.item,
    })),
  });
}

function schemaFaqPage(faqs) {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });
}

function schemaArticle(slug) {
  const s = sourceFor(slug).src;
  return ld({
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': SITE.url(slug) + '#article',
    headline: s.h1,
    description: s.desc,
    author: { '@id': SITE.ids.person },
    publisher: { '@id': SITE.ids.business },
    datePublished: s.datePublished,
    dateModified: s.dateModified,
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': SITE.url(slug) },
    image: SITE.domain + '/images/og-cover.jpg',
  });
}

function schemaItemList(slug) {
  const hi = isHi(slug);
  const s = sourceFor(slug).src;
  const body = s.hi && hi ? s.hi : s;
  const list = body.cards || body.order || s.cards || s.order || [];
  const items = list.map((c, i) => {
    const slugOf = typeof c === 'string' ? c : c.slug;
    const entry = [...ALL_SERVICES, ...LOCATIONS].find((x) => x.slug === slugOf);
    const name = entry ? (hi && entry.hi ? entry.hi.h1 : entry.h1) : slugOf;
    const path = localizedPath(slugOf, hi).replace(/^\//, '');
    return {
      '@type': 'ListItem',
      position: i + 1,
      name,
      url: SITE.url(path),
    };
  });
  if (!items.length) return '';
  return ld({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: body.h1,
    itemListElement: items,
  });
}

// OfferCatalog is emitted only on the services hub and individual service pages.
function schemaServiceCatalog(slug) {
  const hi = isHi(slug);
  const catalogPath = hi ? 'hi/services' : 'services';
  return ld({
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': SITE.domain + '/' + catalogPath + '#catalog',
    name: SITE.name + (hi ? ' सेवाएं' : ' services'),
    itemListElement: ALL_SERVICES.map((s, i) => {
      const body = hi && s.hi ? s.hi : s;
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: body.h1,
          serviceType: (hi && s.hi ? s.hi.keywords : s.keywords)[0],
          description: body.desc,
          url: SITE.url(hi ? 'hi/' + s.slug : s.slug),
          provider: { '@id': SITE.ids.business },
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: SITE.url(hi ? 'hi/contact' : 'contact'),
            servicePhone: SITE.phone,
          },
        },
      };
    }),
  });
}

function schemaFor(slug, kind) {
  if (kind === 'legal') return '';
  const found = sourceFor(slug);
  if (!found) return '';
  const s = found.src;
  const body = s.hi && isHi(slug) ? s.hi : s;
  const blocks = [];

  if (LOCAL_BUSINESS_SLUGS.has(slug)) blocks.push(schemaLocalBusiness());
  if (kind === 'home') blocks.push(schemaWebSite());
  if (PERSON_SLUGS.has(slug)) blocks.push(schemaPerson());
  blocks.push(schemaBreadcrumb(slug));

  if (FAQ_SCHEMA_SLUGS.has(slug) && body.faqs && body.faqs.length) {
    blocks.push(schemaFaqPage(body.faqs));
  }
  if (ARTICLE_SLUGS.has(slug)) blocks.push(schemaArticle(slug));
  if (kind === 'service' || slug === 'services' || slug === 'hi/services') {
    blocks.push(schemaServiceCatalog(slug));
  }
  const il = schemaItemList(slug);
  if (il) blocks.push(il);

  return blocks.filter(Boolean).join('\n');
}

// ---------------------------------------------------------------------------
// HEADER / FOOTER
// ---------------------------------------------------------------------------
const NAV = [
  { slug: '', label: 'Home', labelHi: 'मुख्य पृष्ठ' },
  { slug: 'about', label: 'About', labelHi: 'हमारे बारे में' },
  { slug: 'services', label: 'Services', labelHi: 'सेवाएं' },
  { slug: 'contact', label: 'Contact', labelHi: 'संपर्क करें' },
];

function header(slug) {
  const hi = isHi(slug);
  const plainSlug = hi ? slug.slice(3) : slug;
  const home = hi ? '/hi/' : '/';
  const link = (n) =>
    hi ? (n.slug ? '/hi/' + n.slug : '/hi/') : n.slug ? '/' + n.slug : '/';
  const twin = twinOf(slug);
  const langLinks = hi
    ? twin
      ? `<a class="lang-link" href="${twin}" hreflang="en" lang="en">English</a>`
      : ''
    : twin
    ? `<a class="lang-link" href="${twin}" hreflang="hi" lang="hi">हिन्दी</a>`
    : '';
  const langNav = langLinks
    ? `
        <nav class="lang-switch" aria-label="Language">
      ${langLinks}
    </nav>`
    : '';

  return `<header>
    <div class="container header-container">
      <div class="header-left">
        <a href="${home}" class="logo-wrapper">
          <img src="/images/logo.png" width="200" height="200" alt="Deepak Tantrik emblem" decoding="async">
          <span class="brand-name">${esc(hi ? 'दीपक तांत्रिक' : SITE.name)}</span>
        </a>${langNav}
      </div>

      <nav class="nav-links" aria-label="Main">
        ${NAV.map(
          (n) =>
            `<a href="${link(n)}"${n.slug === plainSlug || (plainSlug === '' && n.slug === '') ? ' aria-current="page"' : ''}>${hi ? n.labelHi : n.label}</a>`
        ).join('\n        ')}
      </nav>

      <button class="hamburger" type="button" aria-label="Menu" aria-expanded="false">${GLYPH.menu}</button>
    </div>
  </header>`;
}

function localizedPath(slug, hi) {
  if (!hi) return slug === '' ? '/' : '/' + slug;
  const s = sourceFor(slug);
  if (s && s.src.hasHi) return slug === '' ? '/hi/' : '/hi/' + slug;
  return slug === '' ? '/' : '/' + slug;
}

function anchorFor(src, hi) {
  if (hi) return src.hi ? src.hi.h1 : src.hiAnchor || null;
  return src.h1;
}

const CORE_FOOTER_LINKS = [
  { slug: '', en: 'Home', hi: 'मुख्य पृष्ठ' },
  { slug: 'about', en: 'About', hi: 'हमारे बारे में' },
  { slug: 'services', en: 'Services', hi: 'सेवाएं' },
  { slug: 'contact', en: 'Contact', hi: 'संपर्क करें' },
  { slug: 'verify', en: 'Verify identity', hi: 'पहचान की जांच' },
  { slug: 'history-of-mayong-black-magic-assam', en: 'Mayong tradition', hi: null },
  { slug: 'real-tantrik-astrologer-assam', en: 'Finding a real practitioner', hi: null },
];

const SERVICE_FOOTER_LABELS = {
  'black-magic-removal-kamakhya': { en: 'Black magic assessment', hi: 'काला जादू आकलन' },
  'love-problem-solution-kamakhya': { en: 'Love problem guidance', hi: 'प्रेम समस्या मार्गदर्शन' },
  'husband-wife-dispute-mayong': { en: 'Husband-wife dispute', hi: 'पति-पत्नी विवाद' },
  'vashikaran-specialist-mayong': { en: 'Vashikaran guidance', hi: 'वशीकरण मार्गदर्शन' },
  'kundli-consultation': { en: 'Kundli consultation', hi: 'कुंडली परामर्श' },
};

function legalLinks(hi) {
  if (hi) return '';
  return `
        <nav aria-label="Legal and site notices">
          <h3 class="footer-legal-title">Legal</h3>
          <ul class="footer-legal">
            ${LEGAL.map((p) => `<li><a href="/${p.slug}">${esc(p.navLabel)}</a></li>`).join('\n            ')}
          </ul>
        </nav>`;
}

function footer(slug) {
  const hi = isHi(slug);
  const addrs = hi ? SITE.addresses.map((a) => a.labelHi) : SITE.addresses.map((a) => a.label);

  return `<footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col footer-col--brand">
          <div class="footer-brand">
            <img src="/images/logo.png" width="200" height="200" alt="Deepak Tantrik emblem" loading="lazy" decoding="async">
            <span class="brand-name">${esc(hi ? 'दीपक तांत्रिक' : SITE.name)}</span>
          </div>
          <p class="footer-blurb">${rich(
            hi
              ? 'मायोंग, असम की सात पीढ़ियों की तंत्र परंपरा और कामाख्या मंदिर, गुवाहाटी से जुड़ा पारिवारिक अभ्यास। परामर्श गुवाहाटी और मायोंग दोनों स्थानों पर उपलब्ध है।'
              : 'A family tantra practice rooted in Mayong, Assam, and connected with the Kamakhya Temple tradition in Guwahati. Consultations are available at both locations.'
          )}</p>
          <ul class="contact-list">
            <li><i class="ci" aria-hidden="true">${GLYPH.pin}</i><div><strong>${hi ? 'कामाख्या कार्यालय' : 'Kamakhya office'}</strong>
              <span>${esc(SITE.addresses[0].street)}, ${esc(SITE.addresses[0].locality)} ${esc(SITE.addresses[0].postal)}</span>
            </div></li>
            <li><i class="ci" aria-hidden="true">${GLYPH.pin}</i><div><strong>${hi ? 'मायोंग आश्रम' : 'Mayong Ashram'}</strong>
              <span>${esc(SITE.addresses[1].street)}, ${esc(addrs[1])} ${esc(SITE.addresses[1].postal)}</span>
            </div></li>
            <li><i class="ci" aria-hidden="true">${GLYPH.phone}</i><div><strong>${hi ? 'फोन और व्हाट्सएप' : 'Phone and WhatsApp'}</strong>
              <a href="${SITE.phoneHref}">${esc(SITE.phone)}</a>
            </div></li>
            <li><i class="ci" aria-hidden="true">${GLYPH.mail}</i><div><strong>${hi ? 'ईमेल' : 'Email'}</strong>
              <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
            </div></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>${hi ? 'मुख्य पृष्ठ' : 'Core Pages'}</h3>
          <ul class="footer-links">
            ${CORE_FOOTER_LINKS.filter((l) => !hi || l.hi)
              .map((l) => `<li><a href="${localizedPath(l.slug, hi)}">${esc(hi ? l.hi : l.en)}</a></li>`)
              .join('\n            ')}
          </ul>
        </div>

        <div class="footer-col">
          <h3>${hi ? 'सेवाएं' : 'Services'}</h3>
          <ul class="footer-links">
            ${ALL_SERVICES.map((s) => {
              const label = SERVICE_FOOTER_LABELS[s.slug] || { en: s.h1, hi: s.hi ? s.hi.h1 : s.h1 };
              return `<li><a href="${localizedPath(s.slug, hi)}">${esc(hi ? label.hi : label.en)}</a></li>`;
            }).join('\n            ')}
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        ${legalLinks(hi)}
        ${GAME_COPYRIGHT(hi)}
      </div>
    </div>
  </footer>

  <div class="floating-buttons">
    <a href="${SITE.wa(hi ? 'नमस्ते दीपक तांत्रिक जी, मुझे मार्गदर्शन चाहिए' : 'Hello Deepak Tantrik Ji, I would like some guidance')}" target="_blank" rel="noopener" class="float-btn float-wa" aria-label="${hi ? 'व्हाट्सएप पर संपर्क करें' : 'Contact on WhatsApp'}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.373-.043c.098-.115.427-.497.543-.668.115-.173.231-.144.391-.087.159.058 1.012.477 1.185.564.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg>
    </a>
  </div>

  <nav class="mobile-cta-bar" aria-label="${hi ? 'त्वरित संपर्क' : 'Quick contact'}">
    <a href="${SITE.phoneHref}" class="mcta mcta--call">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      <span>${hi ? 'कॉल करें' : 'Call'}</span>
    </a>
    <a href="${SITE.wa(hi ? 'नमस्ते दीपक तांत्रिक जी, मुझे मार्गदर्शन चाहिए' : 'Hello Deepak Tantrik Ji, I would like some guidance')}" target="_blank" rel="noopener" class="mcta mcta--wa">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.373-.043c.098-.115.427-.497.543-.668.115-.173.231-.144.391-.087.159.058 1.012.477 1.185.564.173.087.289.129.332.202.043.073.043.423-.101.827z"/></svg>
      <span>WhatsApp</span>
    </a>
    <a href="${hi ? '/hi/contact' : '/contact'}" class="mcta mcta--form">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
      <span>${hi ? 'संदेश' : 'Message'}</span>
    </a>
  </nav>`;
}

const GAME_COPYRIGHT = (hi) =>
  hi
    ? `&copy; 2026 दीपक तांत्रिक। सर्वाधिकार सुरक्षित।`
    : `&copy; 2026 ${SITE.name}. All rights reserved.`;

module.exports = {
  GLYPH,
  ICONS,
  esc,
  rich,
  plain,
  stars,
  allPages,
  indexablePages,
  noindexPages,
  sourceFor,
  isHi,
  L,
  twinOf,
  anchorFor,
  localizedPath,
  schemaFor,
  schemaLocalBusiness,
  header,
  footer,
  NAV,
  site: SITE,
  services: SERVICES,
  servicesExtended: SERVICES_EXT,
  locations: LOCATIONS,
  guides: GUIDES,
  guidesExtended: GUIDES_EXT,
  legal: LEGAL,
  linkIndexSources: () => [...ALL_SERVICES, ...LOCATIONS, ...ALL_GUIDES, CORE.about, CORE.servicesPage, CORE.contact, CORE.verify],
  core: CORE,
};

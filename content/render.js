// content/render.js
// Page body renderers. Services, locations and guides share one shape
// (hero -> intro split -> deep narrative -> FAQ -> related links), so they share
// a single renderer. Home, about, services hub, contact, verify, legal and 404
// have their own.

const UI = require('./ui');
const SITE = require('./site');
const { GLYPH, ICONS, esc, rich, isHi, L } = UI;
const ALL_SERVICES = [...UI.services, ...UI.servicesExtended];

// Testimonials are never rendered. No review claim exists on this site.
const SHOW_TESTIMONIALS = false;

const cta = (hi, opts = {}) => {
  const primaryLabel = opts.primary || (hi ? 'कॉल या व्हाट्सएप' : 'Call or WhatsApp');
  const secondaryHref = opts.secondaryHref || (hi ? '/hi/services' : '/services');
  const secondaryLabel = opts.secondaryLabel || (hi ? 'सेवाएं देखें' : 'View Services');
  return `
    <div class="cta-group">
      <a href="${SITE.phoneHref}" class="btn-primary">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        <span>${primaryLabel}</span>
      </a>
      <a href="${secondaryHref}" class="btn-outline">${secondaryLabel}</a>
    </div>`;
};

const kicker = (hi) =>
  hi ? 'मायोंग और कामाख्या &middot; असम' : 'Mayong &amp; Kamakhya &middot; Assam';

function editorialCard(hi) {
  return `<div class="editorial-card">
        <p class="editorial-card-kicker">${hi ? 'सीधा संपर्क' : 'Direct contact'}</p>
        <a class="editorial-card-phone" href="${SITE.phoneHref}">${esc(SITE.phone)}</a>
        <p class="editorial-card-line">${hi ? 'कामाख्या मंदिर मार्ग, गुवाहाटी<br>मायोंग आश्रम, मोरिगांव' : 'Kamakhya Temple Road, Guwahati<br>Mayong Ashram, Morigaon'}</p>
      </div>`;
}

function homeEmblemCard(hi) {
  const locations = hi
    ? ['कामाख्या मंदिर मार्ग, गुवाहाटी 781010', 'मायोंग आश्रम, मोरिगांव 782411']
    : ['Kamakhya Temple Road, Guwahati 781010', 'Mayong Ashram, Morigaon 782411'];
  return `<div class="hero-emblem-card">
        <img class="hero-emblem-logo" src="/images/logo.png" width="200" height="200" alt="Deepak Tantrik emblem" decoding="async">
        <div class="hero-emblem-rule" aria-hidden="true"></div>
        <p class="hero-emblem-name">${hi ? 'दीपक तांत्रिक' : 'Deepak Tantrik'}</p>
        <p class="hero-emblem-kicker">${hi ? 'मायोंग एवं कामाख्या परंपरा &middot; असम' : 'Mayong &amp; Kamakhya Tradition &middot; Assam'}</p>
        <ul class="hero-emblem-meta">
          ${locations.map((line) => `<li>${esc(line)}</li>`).join('\n          ')}
        </ul>
        <a class="hero-emblem-phone" href="${SITE.phoneHref}"><span>${hi ? 'सीधा कॉल / व्हाट्सएप' : 'Direct Call / WhatsApp'}</span> ${esc(SITE.phone)}</a>
      </div>`;
}

function heroAside(s, c, hi) {
  return editorialCard(hi);
}

function faqBlock(faqs, hi) {
  if (!faqs || !faqs.length) return '';
  return `
  <section class="faq-section">
    <div class="container">
      <div class="section-header">
        <h2>${hi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}</h2>
      </div>
      <div class="faq-list">
        ${faqs
          .map(
            (f) => `<details class="faq-item">
          <summary class="faq-question"><h3>${rich(f.q)}</h3><span aria-hidden="true">+</span></summary>
          <div class="faq-answer"><p>${rich(f.a)}</p></div>
        </details>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function testimonialBlock(t, titleHi) {
  if (!SHOW_TESTIMONIALS || !t) return '';
  return '';
}

function relatedBlock(related, hi) {
  const items = (related || [])
    .map((slug) => {
      const found = UI.sourceFor(slug);
      if (!found) return '';
      const text = UI.anchorFor(found.src, hi);
      if (!text) return '';
      return `<a href="${UI.localizedPath(slug, hi)}">${rich(text)} ${GLYPH.arrow}</a>`;
    })
    .filter(Boolean)
    .join('\n          ');
  if (!items) return '';
  return `
  <section class="related-section">
    <div class="container">
      <div class="panel">
        <h2>${hi ? 'और भी देखें' : 'Related Guidance'}</h2>
        <div class="related-links">
          ${items}
        </div>
      </div>
    </div>
  </section>`;
}

const deepBlock = (deep) =>
  (deep || [])
    .map(
      (d) => `<h2>${rich(d.h2)}</h2>
        ${d.p.map((x) => (x === '' ? '' : `<p>${rich(x)}</p>`)).join('\n        ')}`
    )
    .join('\n        ');

// ---------------------------------------------------------------------------
// Generic page: service, location, guide.
// ---------------------------------------------------------------------------
function genericPage(page) {
  const hi = isHi(page.slug);
  const found = UI.sourceFor(page.slug);
  const s = found.src;
  const c = hi ? s.hi : s;

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
${cta(hi)}
      </div>
      <div class="hero-aside">
        ${heroAside(s, c, hi)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container about-split">
      <div class="about-text">
        <h2>${rich(c.h2)}</h2>
        <div class="about-divider"></div>
        ${c.intro.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
      </div>
      <div class="about-aside">
        ${editorialCard(hi)}
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.deep)}
      </div>
    </div>
  </section>
${testimonialBlock(c.testimonial, hi ? 'सफलता की कहानियां' : 'Success Stories')}
${faqBlock(c.faqs, hi)}
${relatedBlock(s.related, hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// Homepage
// ---------------------------------------------------------------------------
function homePage(page) {
  const hi = isHi(page.slug);
  const s = UI.core.home;
  const c = hi ? s.hi : s;
  const path = (p) => (hi ? L(p) : p);
  const all = [...UI.services, ...UI.servicesExtended, ...UI.locations];
  const lookup = Object.fromEntries(all.map((x) => [x.slug, x]));

  return `<main>
  <section class="hero hero--split hero--home">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
${cta(hi, { primary: hi ? 'कॉल या व्हाट्सएप' : 'Call or WhatsApp', secondaryHref: path('/services'), secondaryLabel: hi ? 'सेवाएं देखें' : 'View Services' })}
      </div>
      <div class="hero-aside">
        ${homeEmblemCard(hi)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container about-split">
      <div class="about-text">
        <h2>${rich(c.about.h2)}</h2>
        <div class="about-divider"></div>
        ${c.about.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
        <a href="${path('/about')}" class="learn-more-link">${rich(c.about.linkText)} ${GLYPH.arrow}</a>
      </div>
      <div class="about-aside">
        <div class="editorial-card">
          <p class="editorial-card-kicker">${hi ? 'परंपरा और स्थान' : 'Tradition and place'}</p>
          <p class="editorial-card-line">${hi ? 'सात पीढ़ियों की मायोंग तंत्र परंपरा<br>कामाख्या मंदिर, गुवाहाटी में दीक्षा<br>25+ वर्षों का अभ्यास' : 'Seven-generation Mayong tantra lineage<br>Initiated at Kamakhya Temple, Guwahati<br>25+ years of practice'}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="services-section">
    <div class="container">
      <div class="section-header">
        <h2>${hi ? 'मार्गदर्शन के क्षेत्र' : 'Areas of Guidance'}</h2>
      </div>
      <div class="services-grid">
        ${s.cards
          .map((card) => {
            const e = lookup[card.slug];
            if (!e) return '';
            const text = hi ? e.hi.h1 : e.h1;
            return `<a class="service-card" href="${path('/' + card.slug)}">
          <div class="service-icon-wrapper" aria-hidden="true">
            <svg viewBox="0 0 24 24">${ICONS[card.icon] || ICONS.star}</svg>
          </div>
          <h3>${rich(text)}</h3>
          <span class="card-more">${hi ? 'विस्तार से पढ़ें' : 'Read more'} ${GLYPH.arrow}</span>
        </a>`;
          })
          .join('\n        ')}
      </div>
      <div class="view-all-link">
        <a href="${path('/services')}">${hi ? 'सभी सेवाएं देखें' : 'View All Services'} ${GLYPH.arrow}</a>
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.narrative)}
      </div>
    </div>
  </section>

${faqBlock(c.faqs, hi)}

${relatedBlock(['black-magic-removal-kamakhya', 'love-problem-solution-kamakhya', 'vashikaran-specialist-mayong', 'husband-wife-dispute-mayong', 'best-tantrik-mayong', 'tantrik-baba-guwahati'], hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
function aboutPage(page) {
  const hi = isHi(page.slug);
  const s = UI.core.about;
  const c = hi ? s.hi : s;

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
${cta(hi)}
      </div>
      <div class="hero-aside">
        ${editorialCard(hi)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container">
      <div class="panel">
        <h2>${rich(c.lead.h2)}</h2>
        <div class="about-divider"></div>
        ${c.lead.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.deep)}
      </div>
    </div>
  </section>

${faqBlock(c.faqs, hi)}
${relatedBlock(s.related, hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// Services hub
// ---------------------------------------------------------------------------
function servicesHub(page) {
  const hi = isHi(page.slug);
  const s = UI.core.servicesPage;
  const c = hi ? s.hi : s;
  const lookup = Object.fromEntries(ALL_SERVICES.map((x) => [x.slug, x]));
  const ICON_BY_SLUG = {
    'love-problem-solution-kamakhya': 'heart',
    'black-magic-removal-kamakhya': 'shield',
    'vashikaran-specialist-mayong': 'check',
    'husband-wife-dispute-mayong': 'users',
    'kundli-consultation': 'star',
  };

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
${cta(hi, { secondaryHref: UI.localizedPath('contact', hi), secondaryLabel: hi ? 'संपर्क करें' : 'Contact' })}
      </div>
      <div class="hero-aside">
        ${editorialCard(hi)}
      </div>
    </div>
  </section>

  <section class="services-section">
    <div class="container">
      <div class="section-header">
        <h2>${hi ? 'उपलब्ध मार्गदर्शन' : 'Guidance available'}</h2>
        <p>${hi ? 'हर विषय का विवरण उसके अपने पृष्ठ पर है।' : 'Each area has a full page of its own explaining the process, the setting and the limits.'}</p>
      </div>
      <div class="services-grid">
        ${s.order
          .map((slug) => {
            const e = lookup[slug];
            if (!e) return '';
            const icon = ICON_BY_SLUG[slug] || 'star';
            const title = hi ? e.hi.h1 : e.h1;
            const blurb = (hi ? e.hi.hubBlurb : e.hubBlurb) || (hi ? e.hi.desc : e.desc);
            return `<div class="service-card">
          <div class="service-icon-wrapper" aria-hidden="true">
            <svg viewBox="0 0 24 24">${ICONS[icon]}</svg>
          </div>
          <h3>${rich(title)}</h3>
          <p>${rich(blurb)}</p>
          <a href="${UI.localizedPath(slug, hi)}">${hi ? 'विस्तार से पढ़ें' : 'Read the full page'} ${GLYPH.arrow}</a>
        </div>`;
          })
          .join('\n        ')}
      </div>
      <div class="view-all-link">
        <a href="${UI.localizedPath('contact', hi)}">${hi ? 'संपर्क करें' : 'Contact for a first conversation'} ${GLYPH.arrow}</a>
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.deep)}
      </div>
    </div>
  </section>

${faqBlock(c.faqs, hi)}
${relatedBlock(s.related, hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
function contactPage(page) {
  const hi = isHi(page.slug);
  const s = UI.core.contact;
  const c = hi ? s.hi : s;
  const fallback = `If WhatsApp did not open, call <a href="${SITE.phoneHref}">${esc(SITE.phone)}</a> or email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.`;

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
        <div class="cta-group">
          <a href="${SITE.phoneHref}" class="btn-primary">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
            <span>${hi ? 'अभी कॉल करें' : 'Call now'}</span>
          </a>
          <a href="${SITE.wa(hi ? 'नमस्ते दीपक तांत्रिक जी, मुझे मार्गदर्शन चाहिए' : 'Hello Deepak Tantrik Ji, I would like some guidance')}" target="_blank" rel="noopener" class="btn-outline">${hi ? 'व्हाट्सएप करें' : 'WhatsApp'}</a>
        </div>
      </div>
      <div class="hero-aside">
        ${editorialCard(hi)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container about-split">
      <div class="about-text">
        <h2>${rich(c.lead.h2)}</h2>
        <div class="about-divider"></div>
        ${c.lead.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
        <ul class="contact-list contact-list--page">
          <li><i class="ci" aria-hidden="true">${GLYPH.pin}</i><div><strong>${hi ? 'कामाख्या मंदिर कार्यालय' : 'Kamakhya Temple office'}</strong>
            <span>${esc(SITE.addresses[0].street)}, ${esc(SITE.addresses[0].locality)} ${esc(SITE.addresses[0].postal)}</span>
          </div></li>
          <li><i class="ci" aria-hidden="true">${GLYPH.pin}</i><div><strong>${hi ? 'मायोंग आश्रम' : 'Mayong Ashram'}</strong>
            <span>${esc(SITE.addresses[1].street)}, ${esc(SITE.addresses[1].locality)} ${esc(SITE.addresses[1].postal)}</span>
          </div></li>
          <li><i class="ci" aria-hidden="true">${GLYPH.phone}</i><div><strong>${hi ? 'फोन और व्हाट्सएप' : 'Phone and WhatsApp'}</strong>
            <a href="${SITE.phoneHref}">${esc(SITE.phone)}</a>
          </div></li>
          <li><i class="ci" aria-hidden="true">${GLYPH.mail}</i><div><strong>${hi ? 'ईमेल' : 'Email'}</strong>
            <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
          </div></li>
        </ul>
      </div>
      <div class="about-aside">
        <form class="contact-form" id="contact-form" novalidate data-msg-name="${esc(c.form.invalidName)}" data-msg-phone="${esc(c.form.invalidPhone)}" data-msg-topic="${esc(c.form.invalidTopic)}" data-msg-message="${esc(c.form.invalidMsg)}">
          <h2>${rich(c.form.title)}</h2>
          <label class="sr-only" for="cf-name">${esc(c.form.name)}</label>
          <input id="cf-name" name="name" type="text" placeholder="${esc(c.form.name)}" autocomplete="name" required>
          <label class="sr-only" for="cf-phone">${esc(c.form.phone)}</label>
          <input id="cf-phone" name="phone" type="tel" placeholder="${esc(c.form.phone)}" autocomplete="tel" required>
          <label class="sr-only" for="cf-topic">${esc(c.form.select)}</label>
          <select id="cf-topic" name="topic" required>
            <option value="">${esc(c.form.select)}</option>
            <option value="${hi ? 'प्रेम समस्या' : 'Love problem'}">${hi ? 'प्रेम समस्या' : 'Love problem'}</option>
            <option value="${hi ? 'काला जादू आकलन' : 'Black magic assessment'}">${hi ? 'काला जादू आकलन' : 'Black magic assessment'}</option>
            <option value="${hi ? 'पति-पत्नी विवाद' : 'Marriage dispute'}">${hi ? 'पति-पत्नी विवाद' : 'Marriage dispute'}</option>
            <option value="${hi ? 'वशीकरण मार्गदर्शन' : 'Vashikaran guidance'}">${hi ? 'वशीकरण मार्गदर्शन' : 'Vashikaran guidance'}</option>
            <option value="${hi ? 'कुंडली परामर्श' : 'Kundli consultation'}">${hi ? 'कुंडली परामर्श' : 'Kundli consultation'}</option>
            <option value="${hi ? 'व्यापार या करियर' : 'Business or career'}">${hi ? 'व्यापार या करियर' : 'Business or career'}</option>
            <option value="${hi ? 'अन्य' : 'Other'}">${hi ? 'अन्य' : 'Other'}</option>
          </select>
          <label class="sr-only" for="cf-msg">${esc(c.form.desc)}</label>
          <textarea id="cf-msg" name="message" rows="4" placeholder="${esc(c.form.desc)}" required></textarea>
          <button type="submit">${rich(c.form.btn)}</button>
          <p class="form-note">${rich(c.form.note)}</p>
          <p class="form-feedback" id="form-feedback" role="status" aria-live="polite" hidden>${fallback}</p>
        </form>
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.deep)}
      </div>
    </div>
  </section>

  <section class="map-section">
    <div class="container">
      <div class="map-wrapper">
        <iframe title="${hi ? 'कामाख्या मंदिर, गुवाहाटी का नक्शा' : 'Map of Kamakhya Temple, Guwahati'}" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14321.464731872393!2d91.69671971708892!3d26.16450626027581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a5ad8fdb30e79%3A0xc4eb786fec74bd18!2sKamakhya%20Temple!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
      <div class="travel-box">
        <h2>${hi ? 'गुवाहाटी से यात्रा (~80 किमी)' : 'Visiting from Guwahati (~80 km)'}</h2>
        <p>${hi ? 'कामाख्या मंदिर मार्ग का कार्यालय गुवाहाटी में है और मायोंग आश्रम मोरिगांव में, लगभग 80 किलोमीटर दूर। कॉल करते समय बताएं कि आप किस स्थान पर आना चाहते हैं।' : 'The Kamakhya Temple Road office is in Guwahati and Mayong Ashram is in Morigaon, roughly 80 kilometres away. Mention which location you plan to visit when you call.'}</p>
      </div>
    </div>
  </section>

${faqBlock(c.faqs, hi)}
${relatedBlock(s.related, hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// Verify page
// ---------------------------------------------------------------------------
function verifyPage(page) {
  const hi = isHi(page.slug);
  const s = UI.core.verify;
  const c = hi ? s.hi : s;

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${kicker(hi)}</p>
        <h1>${rich(c.h1)}</h1>
        <p class="hero-sub">${rich(c.sub)}</p>
        <div class="cta-group">
          <a href="${SITE.phoneHref}" class="btn-primary">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
            <span>${hi ? 'अभी कॉल करें' : 'Call now'}</span>
          </a>
          <a href="${SITE.wa(hi ? 'नमस्ते, मैं दीपक तांत्रिक की पहचान जांचना चाहता हूं' : 'Hello, I want to verify I am talking to the real Deepak Tantrik')}" target="_blank" rel="noopener" class="btn-outline">${hi ? 'व्हाट्सएप करें' : 'WhatsApp'}</a>
        </div>
      </div>
      <div class="hero-aside">
        ${editorialCard(hi)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container">
      <div class="panel">
        <h2>${rich(c.lead.h2)}</h2>
        <div class="about-divider"></div>
        ${c.lead.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${c.redFlags.map((r) => `<h2>${rich(r.h2)}</h2>\n        ${r.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container">
      <div class="panel panel--accent">
        <h2>${rich(c.promise.h2)}</h2>
        ${c.promise.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
        <ul class="verify-facts">
          <li><strong>${hi ? 'केवल यही नंबर' : 'Only number'}</strong> <a href="${SITE.phoneHref}">${esc(SITE.phone)}</a></li>
          <li><strong>${hi ? 'कामाख्या मंदिर कार्यालय' : 'Kamakhya Temple office'}</strong> ${esc(SITE.addresses[0].street)}, ${esc(SITE.addresses[0].locality)} ${esc(SITE.addresses[0].postal)}</li>
          <li><strong>${hi ? 'मायोंग आश्रम' : 'Mayong Ashram'}</strong> ${esc(SITE.addresses[1].street)}, ${esc(SITE.addresses[1].locality)} ${esc(SITE.addresses[1].postal)}</li>
          <li><strong>${hi ? 'ईमेल' : 'Email'}</strong> <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>
          <li><strong>${hi ? 'आधिकारिक साइट' : 'Official site'}</strong> ${esc(SITE.domain)}</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(c.deep)}
      </div>
    </div>
  </section>

${faqBlock(c.faqs, hi)}
${relatedBlock(s.related, hi)}
</main>`;
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------
function notFoundPage() {
  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">Mayong &amp; Kamakhya &middot; Assam</p>
        <h1>Page not found</h1>
        <p class="hero-sub">That page does not exist on this site. These are the pages visitors usually want.</p>
        <div class="cta-group">
          <a href="/" class="btn-primary">Return home</a>
          <a href="/contact" class="btn-outline">Contact</a>
        </div>
      </div>
      <div class="hero-aside">
        ${editorialCard(false)}
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        <h2>Useful pages</h2>
        <div class="related-links">
          <a href="/">Home ${GLYPH.arrow}</a>
          <a href="/about">About Deepak Tantrik ${GLYPH.arrow}</a>
          <a href="/services">Services and guidance ${GLYPH.arrow}</a>
          <a href="/contact">Contact and first conversation ${GLYPH.arrow}</a>
          <a href="/verify">Verify identity and official number ${GLYPH.arrow}</a>
        </div>
        <p>You can also call or WhatsApp <a href="${SITE.phoneHref}">${esc(SITE.phone)}</a>.</p>
      </div>
    </div>
  </section>
</main>`;
}

// ---------------------------------------------------------------------------
// Legal pages
// ---------------------------------------------------------------------------
function legalPage(page) {
  const s = UI.sourceFor(page.slug).src;
  const other = UI.legal.filter((p) => p.slug !== page.slug);

  return `<main>
  <section class="hero hero--split">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">Governance</p>
        <h1>${rich(s.h1)}</h1>
        <p class="hero-sub">${rich(s.sub)}</p>
        <p class="legal-effective">Effective from ${esc(s.effectiveDate)}.</p>
      </div>
      <div class="hero-aside">
        ${editorialCard(false)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container">
      <div class="panel">
        <h2>${rich(s.lead.h2)}</h2>
        ${s.lead.p.map((p) => `<p>${rich(p)}</p>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="seo-narrative">
    <div class="container">
      <div class="panel">
        ${deepBlock(s.deep)}
      </div>
    </div>
  </section>

  <section class="about-section">
    <div class="container">
      <div class="panel panel--accent">
        <h2>The other documents on this site</h2>
        <p>These notices are linked from the footer of every English page and are intentionally excluded from search indexing.</p>
        <div class="related-links">
          ${other.map((p) => `<a href="/${p.slug}">${esc(p.navLabel)} ${GLYPH.arrow}</a>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>
</main>`;
}

const RENDERERS = {
  home: homePage,
  about: aboutPage,
  services: servicesHub,
  contact: contactPage,
  verify: verifyPage,
  legal: legalPage,
  service: genericPage,
  location: genericPage,
  article: genericPage,
};

module.exports = { RENDERERS, notFoundPage };

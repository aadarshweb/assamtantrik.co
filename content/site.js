// content/site.js
// Single source of truth for site-wide constants. Every fact here already
// appears on the live site - nothing is invented.

const SITE = {
  // --- Identity ---
  name: 'Deepak Tantrik',
  domain: 'https://assamtantrik.co',
  lang: 'en',
  locale: 'en_IN',
  altLang: 'hi',
  altLocale: 'hi_IN',

  // --- Contact ---
  phone: '+91 9706801250',
  phoneHref: 'tel:+919706801250',
  telDigits: '919706801250',
  waHref: 'https://wa.me/919706801250',
  email: 'deepaktantrik@assamtantrik.co',

  // --- Credentials (all previously published on the site) ---
  jobTitle: 'Tantrik and Vedic Astrologer',
  experience: '25+ years',
  lineage: 'Seven-generation Mayong tantra lineage',

  // --- Locations: TWO physical addresses. Both are PostalAddress objects,
  //     never a single mashed-together string. ---
  addresses: [
    {
      street: 'Kamakhya Temple Road, Malakhuwa',
      locality: 'Guwahati',
      region: 'Assam',
      postal: '781010',
      country: 'IN',
      label: 'Kamakhya Temple, Guwahati',
      labelHi: 'कामाख्या मंदिर, गुवाहाटी',
    },
    {
      street: 'Mayong Ashram, Morigaon',
      locality: 'Mayong',
      region: 'Assam',
      postal: '782411',
      country: 'IN',
      label: 'Mayong Ashram, Assam',
      labelHi: 'मायोंग आश्रम, असम',
    },
  ],
  areaServed: ['Guwahati', 'Mayong', 'Morigaon', 'Assam', 'Kamakhya'],

  // Verified external profiles only. Leave empty until a profile is genuinely
  // under the practitioner's control and can be confirmed by a visitor.
  sameAs: [],

  // Reviews remain off. No review or rating claim is emitted anywhere.
  reviews: {
    enabled: false,
    ratingValue: null,
    reviewCount: null,
    source: null,
  },

  // --- Entity description ---
  description:
    'Deepak Tantrik is a traditional practitioner from Mayong, Assam, connected with the Kamakhya Temple tradition in Guwahati. Consultation by phone or WhatsApp on +91 9706801250.',

  knowsAbout: [
    'Tantra Shastra',
    'Kamakhya Tantra',
    'Mayong Tantra',
    'Vedic Astrology',
    'Vashikaran',
    'Kundli Consultation',
  ],

  // --- Warm ivory heritage-editorial palette (mirrors css/style.css :root) ---
  theme: '#FAF7F2',
  accent: '#6E2C27',

  // --- Social share image. Must stay 1200x630. ---
  ogImage: '/images/og-cover.jpg',
  ogWidth: 1200,
  ogHeight: 630,

  // --- Font CSS, async-loaded in every page head ---
  fontCss:
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
  fontCssHi:
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap',

  // --- Canonical URL for a slug. Homepage is "/" (never "/index.html"). ---
  url: (slug) => (slug === '' ? `${SITE.domain}/` : `${SITE.domain}/${slug}`),

  wa: (text) => `https://wa.me/${SITE.telDigits}?text=${encodeURIComponent(text)}`,
};

// Stable @id anchors. Google builds its entity graph from these cross-references.
SITE.ids = {
  business: `${SITE.domain}/#business`,
  person: `${SITE.domain}/#deepak-tantrik`,
  website: `${SITE.domain}/#website`,
  gallery: `${SITE.domain}/#gallery`,
};

module.exports = SITE;

// content/legal.js
// Governance documents. All three are noindex, follow, crawlable, linked from
// the footer of every English page, absent from the sitemap, and present in
// _redirects so their .html forms 301 to the clean URLs.

const LEGAL = [
  {
    slug: 'privacy-policy',
    file: 'privacy-policy',
    kind: 'legal',
    navLabel: 'Privacy Policy',
    noindex: true,
    priority: '0.2',
    changefreq: 'yearly',
    hasHi: false,
    effectiveDate: '2026-12-20',

    title: 'Privacy Policy for assamtantrik.co | Website Practices',
    desc: 'How assamtantrik.co handles contact details and simple site data. Questions about privacy can be sent to +91 9706801250 or by email.',
    keywords: [
      'privacy policy',
      'data handling notice',
      'personal information requests',
      'consent and records',
      'privacy contact route',
      'policy updates notice',
    ],
    h1: 'Privacy Policy for assamtantrik.co',
    sub: 'A short, plain explanation of what information this website receives and how it is used.',
    lead: {
      h2: 'Our Approach to Privacy',
      p: [
        `This is a small informational website for Deepak Tantrik. It does not create user accounts, take payments online or run a customer database of its own. Privacy matters because people contact a practitioner about personal and family difficulties, so the site is designed to collect as little as possible.`,
        `This policy explains what happens when you read a page, call or message, or send an email. It applies to this website and not to other services you may reach through a link.`,
      ],
    },
    deep: [
      {
        h2: 'Information You Choose to Share',
        p: [
          `If you call or WhatsApp +91 9706801250, you decide what to tell Deepak Tantrik. That may include your name, phone number, a description of your situation and birth details where relevant. The same applies if you send an email to deepaktantrik@assamtantrik.co. This information is used to respond to your enquiry and, if you agree, to arrange a consultation or remedy.`,
          `The contact form on this website does not store your message on the site. It prepares a WhatsApp message in your own browser and opens WhatsApp, where normal WhatsApp privacy terms apply. Nothing is submitted to a server owned by this website when you use the form.`,
        ],
      },
      {
        h2: 'Technical Data and Embedded Services',
        p: [
          `Like most websites, the hosting provider may record basic technical information such as an IP address, browser type, pages requested and timestamps for security and reliability. This site uses Google Fonts to display text and embeds a Google Map on the contact page. Those services may receive technical data such as your IP address under their own privacy policies.`,
          `No advertising network or analytics profile is intentionally built by this site. If that ever changes, this policy will be updated before the change goes live.`,
        ],
      },
      {
        h2: 'Confidentiality and Access Requests',
        p: [
          `Conversations and any details shared during a consultation are treated as confidential. Information is not sold or rented. It may be disclosed only where you ask for it, where it is necessary to deliver an agreed remedy, or where the law requires it.`,
          `You can ask what personal details are held about you and request a correction or deletion by emailing deepaktantrik@assamtantrik.co or calling +91 9706801250. Please provide enough information to identify your enquiry. This policy may be updated from time to time, and the effective date on this page will show the latest version.`,
        ],
      },
    ],
  },

  {
    slug: 'terms',
    file: 'terms',
    kind: 'legal',
    navLabel: 'Terms of Use',
    noindex: true,
    priority: '0.2',
    changefreq: 'yearly',
    hasHi: false,
    effectiveDate: '2026-12-20',

    title: 'Terms of Use for assamtantrik.co | Consultation Terms',
    desc: 'Terms for using assamtantrik.co and arranging a consultation with Deepak Tantrik. Questions can be sent on +91 9706801250 or by email.',
    keywords: [
      'terms of use',
      'consultation terms',
      'website use conditions',
      'service fee terms',
      'booking conditions',
      'terms contact route',
    ],
    h1: 'Terms of Use for assamtantrik.co',
    sub: 'The basic conditions for reading this site and arranging a traditional consultation.',
    lead: {
      h2: 'Using This Website',
      p: [
        `By reading or using assamtantrik.co you accept these terms. The site provides information about Deepak Tantrik, his Mayong family lineage, his Kamakhya Temple initiation and the traditional guidance he offers. The content is for general information and does not create a practitioner-client relationship by itself.`,
        `You agree to use the site lawfully and not to attempt to disrupt it, copy it wholesale or present its content as your own.`,
      ],
    },
    deep: [
      {
        h2: 'Consultations and Remedies',
        p: [
          `A consultation begins with a conversation by phone, WhatsApp or in person. The first conversation is free. If a traditional remedy is assessed as appropriate, its nature, location, expected duration and fixed fee are explained before you agree. You may decline at any point.`,
          `Deepak Tantrik works only in a protective and reconciliatory direction. He does not accept requests to harm, control or punish another person. A consultation is not a substitute for medical, legal, financial or mental health advice, and you remain responsible for decisions in those areas.`,
        ],
      },
      {
        h2: 'No Fixed Outcome Is Promised',
        p: [
          `Traditional practice involves prayer, ritual, astrology and counsel. It cannot control other people, cure medical conditions or guarantee a particular result. No statement on this site or in a consultation should be read as a promise of a fixed outcome or a specific timeline.`,
          `Fees relate to the time, preparation and ritual work involved, not to a guaranteed result. If you believe a fee is unclear or a request is improper, ask for clarification before paying anything.`,
        ],
      },
      {
        h2: 'Content, Links and Changes',
        p: [
          `Text and images on this site belong to their respective owners. Links to third-party sites, maps or messaging services are provided for convenience and do not mean endorsement. Those services have their own terms.`,
          `These terms may be revised when the site or the practice changes. The effective date on this page shows the current version. If any part is found unenforceable, the remaining parts continue to apply. Questions about these terms can be sent to deepaktantrik@assamtantrik.co or +91 9706801250.`,
        ],
      },
    ],
  },

  {
    slug: 'disclaimer',
    file: 'disclaimer',
    kind: 'legal',
    navLabel: 'Disclaimer',
    noindex: true,
    priority: '0.2',
    changefreq: 'yearly',
    hasHi: false,
    effectiveDate: '2026-12-20',

    title: 'Spiritual Guidance Disclaimer | Limits and Notices',
    desc: 'A clear statement of the limits of spiritual and astrological guidance on assamtantrik.co. Call +91 9706801250 or email with any questions.',
    keywords: [
      'spiritual guidance disclaimer',
      'astrology limits notice',
      'consultation disclaimer',
      'no outcome promise',
      'medical legal note',
      'website disclaimer',
    ],
    h1: 'Spiritual Guidance Disclaimer',
    sub: "What this site and Deepak Tantrik's practice can offer, and what they do not claim to do.",
    lead: {
      h2: 'A Traditional Practice, Clearly Bounded',
      p: [
        `Deepak Tantrik offers traditional guidance rooted in the Mayong family lineage and the Kamakhya Temple tradition. That guidance may include conversation, astrology, protective ritual and prayer. It is offered respectfully to people seeking clarity, not as a scientific or medical treatment.`,
        `This disclaimer explains the limits so that no one approaches a consultation expecting more than an honest practitioner can provide.`,
      ],
    },
    deep: [
      {
        h2: 'Not Medical, Legal or Financial Advice',
        p: [
          `Nothing on this website or in a consultation is medical, psychiatric, legal or financial advice. If you have a health concern, consult a qualified doctor. If you have a legal dispute, consult a lawyer. If you are experiencing a mental health crisis or feel unsafe, contact appropriate emergency or support services.`,
          `A traditional remedy should not delay or replace proper care. Deepak Tantrik will tell you when a matter belongs with another professional.`,
        ],
      },
      {
        h2: 'No Guaranteed Results',
        p: [
          `Astrology can describe tendencies and timing, and ritual can provide a structure for prayer and calm, but neither can control another person or guarantee a fixed outcome. No result, cure or improvement is promised or implied by anything on this site.`,
          `Any fee agreed for a remedy is for the time and ritual work involved. It is not payment for a promised result.`,
        ],
      },
      {
        h2: 'Ethical Limits and Third-Party Content',
        p: [
          `Deepak Tantrik does not perform rituals intended to harm anyone and does not accept requests to control another person. This is a firm boundary of the practice.`,
          `The website links to external services such as Google Maps and WhatsApp for convenience. Their content and privacy practices are outside this site's control. If anything on this site is unclear, please ask before acting on it by calling +91 9706801250 or emailing deepaktantrik@assamtantrik.co.`,
        ],
      },
    ],
  },
];

module.exports = LEGAL;

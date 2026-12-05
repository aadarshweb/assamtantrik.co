// content/core.js
// Homepage, About, Services hub and Contact.
//
// These four carry the brand cluster and the whole Hindi contact-intent cluster
// (kamakhya tantrik contact number, kamakhya mandir ke tantrik ka number), so
// their Hindi versions are the highest-value pages on the site.
//
// v4 Step 10: word count is a PROXY, not a target. Never pad. But note that on
// the live site contact.html was the thinnest page at 373 words and services.html
// at 434 - both are grown here because they carry commercial intent.

module.exports = {
  // =====================================================================
  home: {
    slug: '',
    file: 'index',
    kind: 'home',
    priority: '1.0',
    changefreq: 'weekly',
    hasHi: true,

    title: 'Best Tantrik in Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Best tantrik in Kamakhya & Mayong, Assam. 25+ years, 7-gen lineage, Kamakhya diksha. Black magic, vashikaran, love problems. Free consult. +91 9706801250.',
    keywords: [
      'best tantrik in kamakhya temple',
      'best tantrik in kamakhya',
      'best tantrik in mayong',
      'kamakhya mandir tantrik',
      'kamakhya tantrik contact number',
      'assam tantrik',
      'tantrik in guwahati',
      'best tantrik in assam',
      'mayong tantrik contact number',
      'genuine tantrik kamakhya',
    ],
    h1: 'Best Tantrik in Kamakhya Temple and Mayong, Assam',
    sub: 'Genuine guidance for relationship issues, vashikaran, black magic removal, business problems & childlessness. 25+ years • 7-generation Mayong lineage • Kamakhya diksha • Free first consultation.',

    // About split section
    about: {
      h2: 'Deepak Tantrik: Born in Mayong, Initiated at Kamakhya',
      img: '/images/portrait.jpg',
      imgAlt: 'Deepak Tantrik, best tantrik in Kamakhya Temple and Mayong, during a ritual in Guwahati',
      p: [
        'Deepak Tantrik was born in Mayong, Assam — a place long associated with tantra in Assamese tradition. He was trained in the family practice there for seven generations and later received formal diksha at Kamakhya Temple in Guwahati. The work covers relationship and marriage problems, family conflict, business difficulties, childlessness, and situations people describe as a negative or harmful presence.',
        'He does not promise a guaranteed result. The first consultation is free so you can decide whether the practice is right for your situation. If a remedy is appropriate, it is described in full and quoted before anything begins. If the honest answer is that you need a doctor, a lawyer, or a different kind of help, you will be told that instead.',
      ],
      linkText: 'Learn about Deepak Tantrik, Mayong tantra lineage & Kamakhya initiation',
    },

    // Service cards shown on the homepage. Titles and blurbs come from the
    // service registry where a page exists, so the homepage can never drift
    // from the page it links to.
    cards: [
      { slug: 'love-problem-solution-kamakhya', icon: 'heart' },
      { slug: 'husband-wife-dispute-mayong', icon: 'users' },
      { slug: 'black-magic-removal-kamakhya', icon: 'shield' },
      { slug: 'vashikaran-specialist-mayong', icon: 'check' },
      { slug: 'business-problem-solution', icon: 'briefcase' },
      { slug: 'childless-problem-solution', icon: 'heart' },
      { slug: 'evil-eye-removal', icon: 'shield' },
      { slug: 'kundli-consultation', icon: 'star' },
      { slug: 'best-tantrik-mayong', icon: 'star' },
      { slug: 'tantrik-baba-guwahati', icon: 'sun' },
    ],

    // Two unique narrative blocks. These REPLACE the boilerplate block that
    // was duplicated verbatim on every inner page in v3.
    narrative: [
      {
        h2: 'Training in Mayong, Initiation at Kamakhya — The Dual Authority',
        p: [
          'Deepak Tantrik\'s training began in Mayong, Assam, in a family that has practised tantra for seven generations. He learned Jyotish and the family ritual tradition there before moving to Guwahati. That early training is the basis of the practice: a careful reading of the situation first, and a remedy only where one is appropriate.',
          'He later moved to Guwahati and was initiated at Kamakhya Temple, where he now maintains an office near the temple at Malakhuwa (pin 781010). He practises at both locations — the Mayong Ashram in Morigaon (pin 782411) and the Kamakhya Temple office — and the choice of location is part of the assessment rather than a marketing detail. Clients who want to understand the Mayong lineage can read the Mayong page; clients who want the temple practice can read the Kamakhya page.',
        ],
      },
      {
        h2: 'What the Practice Actually Covers — And What It Does Not',
        p: [
          'The problems most often brought to him are relationship breakdowns, family disputes, business difficulties, childlessness, and a persistent sense that something is wrong. Not all of them are spiritual, and the practice is organised around sorting that out. Where a spiritual cause is assessed as present, the remedy is specific and explained in advance. Where it is not, you will be told honestly.',
          'The first consultation is free and carries no obligation. Bring your date and time of birth where astrology is relevant, and a plain description of what has happened. You will get an assessment, an explanation of what a remedy would involve, and a clear statement of its limits. The contact number is +91 9706801250 (call or WhatsApp).',
        ],
      },
      {
        h2: 'Why Clients Choose Deepak Tantrik — Verifiable Credentials',
        p: [
          '<strong>Seven-generation Mayong lineage</strong> — family has practised in Mayong, Morigaon for 7 generations, verifiable through local elders.',
          '<strong>Kamakhya Temple diksha</strong> — formal initiation at the Shakti Peetha, not a self-proclaimed title.',
          '<strong>Two physical addresses</strong> — Kamakhya Temple office (Malakhuwa, Guwahati 781010) and Mayong Ashram (Morigaon 782411), both walk-in.',
          '<strong>One direct phone number</strong> — +91 9706801250 reaches the practitioner directly, no call centre, no agents.',
          '<strong>Free first consultation</strong> — honest assessment, no obligation, no upfront payment.',
          '<strong>No guaranteed results</strong> — ethical practice states limitations upfront; this is the mark of a genuine practitioner.',
        ],
      },
    ],

    faqs: [
      {
        q: 'Who is the best tantrik in Kamakhya?',
        a: 'Deepak Tantrik has practised for more than 25 years. He was born into a seven-generation Mayong tantra lineage and received formal diksha at Kamakhya Temple. Contact: +91 9706801250.',
      },
      {
        q: 'Can kamakhya temple black magic be removed?',
        a: 'A remedy may be appropriate where an ordinary cause has been ruled out and a spiritual cause is assessed as present. No honest practitioner can promise a guaranteed outcome. The first consultation is free and is used to decide whether a remedy makes sense.',
      },
      {
        q: 'Where does Deepak Tantrik practice?',
        a: 'He practises at two walk-in locations: the Kamakhya Temple office in Malakhuwa, Guwahati (pin 781010) and his Mayong Ashram in Morigaon (pin 782411). He is available on call and WhatsApp at +91 9706801250.',
      },
      {
        q: 'What is Mayong, Assam famous for?',
        a: 'Mayong, in Morigaon district, has a long association with tantra in Assamese folklore, and families there have practised it for generations. Deepak Tantrik was born into one of those families. It is also known for palm-leaf manuscripts and the Mayong Central Museum.',
      },
      {
        q: 'How do I get the Mayong tantrik contact number?',
        a: 'The mayong tantrik contact number is +91 9706801250. You can call or WhatsApp directly on that number. He is also reachable in person at the Kamakhya Temple office in Guwahati and at the Mayong Ashram.',
      },
      {
        q: 'How much does a consultation cost?',
        a: 'The first consultation is free and there is no obligation. Fees for a specific remedy are explained in full before any work begins. Calling +91 9706801250 reaches Deepak Tantrik directly, with no middleman.',
      },
      {
        q: 'Do you offer online/remote consultation?',
        a: 'Yes. The first consultation is by phone or WhatsApp on +91 9706801250. Many clients are outside Assam or India. Remedies (if needed) are performed at the appropriate location on your behalf with photo/video confirmation.',
      },
      {
        q: 'Is there a genuine tantrik in Kamakhya Temple?',
        a: 'Yes. Deepak Tantrik holds formal diksha from Kamakhya Temple and a seven-generation Mayong lineage. Both are verifiable. The guide on <a href="/real-tantrik-astrologer-assam">how to identify a genuine tantrik in Assam</a> lists the checks you should make before paying anyone.',
      },
    ],

    testimonials: [],

    // --- HINDI ---
    hi: {
      title: 'कामाख्या और मायोंग के सर्वश्रेष्ठ तांत्रिक | दीपक तांत्रिक',
      desc:
        'कामाख्या और मायोंग, असम में सर्वश्रेष्ठ तांत्रिक। 25+ वर्ष, 7-पीढ़ी वंश, कामाख्या दीक्षा। काला जादू, वशीकरण, प्रेम समस्या। निःशुल्क परामर्श। +91 9706801250।',
      keywords: [
        'कामाख्या मंदिर में सर्वश्रेष्ठ तांत्रिक',
        'कामाख्या में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग के सर्वश्रेष्ठ तांत्रिक',
        'कामाख्या मंदिर तांत्रिक',
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'असम तांत्रिक',
        'गुवाहाटी में तांत्रिक',
        'असम में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग तांत्रिक कांटैक्ट नंबर',
        'असली तांत्रिक कामाख्या',
      ],
      h1: 'कामाख्या मंदिर और मायोंग, असम के सर्वश्रेष्ठ तांत्रिक',
      sub: 'रिश्तों की समस्याओं, वशीकरण, काला जादू हटाने, व्यापार समस्याओं और संतान दोष के लिए वास्तविक मार्गदर्शन। 25+ वर्ष • 7-पीढ़ी मायोंग वंश • कामाख्या दीक्षा • निःशुल्क पहला परामर्श।',
      about: {
        h2: 'दीपक तांत्रिक: मायोंग में जन्म, कामाख्या से दीक्षित',
        img: '/images/portrait.jpg',
        imgAlt: 'गुवाहाटी में एक अनुष्ठान के दौरान दीपक तांत्रिक, कामाख्या मंदिर और मायोंग के सर्वश्रेष्ठ तांत्रिक',
        p: [
          'दीपक तांत्रिक का जन्म मायोंग, असम में हुआ — एक स्थान जो असमिया परंपरा में तंत्र से लंबे समय से जुड़ा है। उनका प्रशिक्षण वहां सात पीढ़ियों के पारिवारिक अभ्यास में हुआ और बाद में उन्हें गुवाहाटी में कामाख्या मंदिर में औपचारिक दीक्षा मिली। कार्य में संबंध और विवाह की समस्याएं, पारिवारिक संघर्ष, व्यापार की कठिनाइयां, संतानहीनता, और वे स्थितियां शामिल हैं जिन्हें लोग नकारात्मक या हानिकारक उपस्थिति के रूप में वर्णित करते हैं।',
          'वे किसी परिणाम की गारंटी नहीं देते। पहला परामर्श निःशुल्क है ताकि आप तय कर सकें कि अभ्यास आपकी स्थिति के लिए सही है या नहीं। यदि उपाय उपयुक्त है, तो इसे पूरी तरह से वर्णित और कुछ भी शुरू करने से पहले उद्धृत किया जाता है। यदि ईमानदार उत्तर यह है कि आपको एक डॉक्टर, एक वकील, या एक अलग तरह की मदद की जरूरत है, तो आपको वही बताया जाएगा।',
        ],
        linkText: 'दीपक तांत्रिक, मायोंग तंत्र वंश और कामाख्या दीक्षा के बारे में जानें',
      },
      narrative: [
        {
          h2: 'मायोंग में प्रशिक्षण, कामाख्या में दीक्षा — दोहरा अधिकार',
          p: [
            'दीपक तांत्रिक का प्रशिक्षण असम के मायोंग में शुरू हुआ, एक परिवार में जो सात पीढ़ियों से तंत्र का अभ्यास कर रहा है। उन्होंने वहां ज्योतिष और पारिवारिक अनुष्ठान परंपरा सीखी, फिर गुवाहाटी चले गए। वह प्रारंभिक प्रशिक्षण अभ्यास का आधार है: पहले स्थिति का सावधानीपूर्वक पठन, और उपाय केवल जहां उपयुक्त हो।',
            'बाद में वे गुवाहाटी चले गए और कामाख्या मंदिर में दीक्षित हुए, जहां वे अब मंदिर के पास मलाखुवा (पिन 781010) में एक कार्यालय रखते हैं। वे दोनों स्थानों पर अभ्यास करते हैं — मोरीगांव में मायोंग आश्रम (पिन 782411) और कामाख्या मंदिर कार्यालय — और स्थान का चुनाव आकलन का हिस्सा है न कि मार्केटिंग विवरण। जो ग्राहक मायोंग वंश समझना चाहते हैं वे मायोंग पृष्ठ पढ़ सकते हैं; जो मंदिर अभ्यास चाहते हैं वे कामाख्या पृष्ठ पढ़ सकते हैं।',
          ],
        },
        {
          h2: 'अभ्यास वास्तव में क्या कवर करता है — और क्या नहीं',
          p: [
            'उनके पास लाई जाने वाली सबसे आम समस्याएं हैं: संबंध टूटना, पारिवारिक विवाद, व्यापार की कठिनाइयां, संतानहीनता, और यह लगातार भावना कि कुछ गलत है। उनमें से सभी आध्यात्मिक नहीं हैं, और अभ्यास इसे छांटने के आसपास संगठित है। जहां आध्यात्मिक कारण मौजूद पाया जाता है, उपाय विशिष्ट होता है और पहले से समझाया जाता है। जहां नहीं है, आपको ईमानदारी से बताया जाता है।',
            'पहला परामर्श निःशुल्क है और कोई बाध्यता नहीं। जहां ज्योतिष प्रासंगिक हो वहां अपनी जन्म तिथि और समय लाएं, और जो हुआ उसका सादा विवरण। आपको एक आकलन मिलेगा, एक उपाय में क्या शामिल होगा इसकी व्याख्या, और इसकी सीमाओं का स्पष्ट विवरण। संपर्क नंबर है +91 9706801250 (कॉल या व्हाट्सएप)।',
          ],
        },
        {
          h2: 'क्यों ग्राहक दीपक तांत्रिक को चुनते हैं — सत्यापन योग्य प्रमाण',
          p: [
            '<strong>सात-पीढ़ी मायोंग वंश</strong> — परिवार ने मोरीगांव के मायोंग में 7 पीढ़ियों तक अभ्यास किया है, स्थानीय बुजुर्गों के माध्यम से सत्यापन योग्य।',
            '<strong>कामाख्या मंदिर दीक्षा</strong> — शक्तिपीठ पर औपचारिक दीक्षा, स्व-घोषित शीर्षक नहीं।',
            '<strong>दो भौतिक पते</strong> — कामाख्या मंदिर कार्यालय (मलाखुवा, गुवाहाटी 781010) और मायोंग आश्रम (मोरीगांव 782411), दोनों वॉक-इन।',
            '<strong>एक सीधा फोन नंबर</strong> — +91 9706801250 सीधे चिकित्सक तक पहुंचाता है, कोई कॉल सेंटर नहीं, कोई एजेंट नहीं।',
            '<strong>निःशुल्क पहला परामर्श</strong> — ईमानदार आकलन, कोई बाध्यता नहीं, कोई अग्रिम भुगतान नहीं।',
            '<strong>कोई गारंटीड परिणाम नहीं</strong> — नैतिक अभ्यास सीमाओं को पहले से बताता है; यह एक वास्तविक चिकित्सक की पहचान है।',
          ],
        },
      ],
      faqs: [
        {
          q: 'कामाख्या में सबसे अच्छे तांत्रिक कौन हैं?',
          a: 'दीपक तांत्रिक के पास 25+ वर्ष का अनुभव है, वे सात पीढ़ियों की मायोंग तंत्र वंश में जन्मे हैं, और कामाख्या मंदिर से औपचारिक दीक्षा प्राप्त है। संपर्क: +91 9706801250।',
        },
        {
          q: 'क्या कामाख्या मंदिर का काला जादू हटाया जा सकता है?',
          a: 'हां। दीपक जी जैसे प्रामाणिक कामाख्या मंदिर तांत्रिक की मदद से गंभीर काला जादू और नकारात्मक ऊर्जा हटाने का प्रयास किया जा सकता है, और आपके परिवार के लिए सुरक्षा कवच बनाया जाता है।',
        },
        {
          q: 'दीपक तांत्रिक कहाँ अभ्यास करते हैं?',
          a: 'वे दो स्थानों पर अभ्यास करते हैं: गुवाहाटी के मलाखुवा में कामाख्या मंदिर (पिन 781010) और मोरिगांव के मायोंग आश्रम (पिन 782411)। वे +91 9706801250 पर कॉल और व्हाट्सएप पर उपलब्ध हैं।',
        },
        {
          q: 'मायोंग, असम किस बात के लिए प्रसिद्ध है?',
          a: 'मोरिगांव जिले का मायोंग भारत में तंत्र और ओकल्ट साधना की प्राचीन राजधानी है, जिसका उल्लेख कलिका पुराण और योगिनी तंत्र में मिलता है और जो सदियों पुराने ताड़पत्र ग्रंथों में सुरक्षित है। दीपक तांत्रिक इसी वंश में जन्मे हैं।',
        },
        {
          q: 'मायोंग तांत्रिक का कांटैक्ट नंबर कैसे मिलेगा?',
          a: 'मायोंग तांत्रिक कांटैक्ट नंबर +91 9706801250 है। आप उसी नंबर पर सीधे कॉल या व्हाट्सएप कर सकते हैं। गुवाहाटी के कामाख्या मंदिर कार्यालय और मायोंग आश्रम में भी वे व्यक्तिगत रूप से उपलब्ध हैं।',
        },
        {
          q: 'परामर्श की फीस कितनी है?',
          a: 'पहली बातचीत निःशुल्क है और कोई बाध्यता नहीं है। किसी विशेष उपाय की शुल्क कार्य शुरू होने से पूरी तरह बता दी जाती है। +91 9706801250 पर कॉल करने पर आप सीधे दीपक तांत्रिक तक पहुँचते हैं, बीच में कोई बिचौलिया नहीं।',
        },
        {
          q: 'क्या आप ऑनलाइन/दूरस्थ परामर्श देते हैं?',
          a: 'हां। पहला परामर्श +91 9706801250 पर फोन या व्हाट्सएप पर होता है। कई ग्राहक असम या भारत के बाहर हैं। उपाय (यदि आवश्यक) उपयुक्त स्थान पर आपकी ओर से किए जाते हैं, फोटो/वीडियो पुष्टि के साथ।',
        },
        {
          q: 'क्या कामाख्या मंदिर में कोई असली तांत्रिक है?',
          a: 'हां। दीपक तांत्रिक के पास कामाख्या मंदिर से औपचारिक दीक्षा और सात-पीढ़ी मायोंग वंश है। दोनों सत्यापन योग्य हैं। <a href="/hi/real-tantrik-astrologer-assam">असम में असली तांत्रिक की पहचान कैसे करें</a> गाइड उन जांचों को सूचीबद्ध करती है जो किसी को भुगतान करने से पहले आपको करनी चाहिए।',
        },
      ],
      testimonials: [],
    },
  },

  // =====================================================================
  about: {
    slug: 'about',
    file: 'about',
    kind: 'default',
    priority: '0.85',
    changefreq: 'monthly',
    hasHi: true,

    title: 'About Deepak Tantrik: Mayong Lineage, Kamakhya Diksha',
    desc:
      'About Deepak Tantrik: 7th-gen Mayong tantra practitioner, Kamakhya diksha, 25+ years practice. Two addresses, one number. Call +91 9706801250.',
    keywords: [
      'about deepak tantrik',
      'mayong tantra expert',
      'real tantrik assam',
      'kamakhya temple tantriks',
      'best tantrik in mayong',
      'assam tantrik',
      'mayong tantrik contact number',
      'deepak tantrik lineage',
      'kamakhya diksha',
      'genuine tantrik verification',
    ],
    h1: 'About Deepak Tantrik',
    sub: 'The journey of a genuine Mayong tantra practitioner — born in Mayong, initiated at Kamakhya Temple (Shakti Peetha), 25+ years of ethical practice. Verifiable credentials, transparent limits.',

    lead: {
      h2: 'The Journey of a True Vedic Master — Lineage, Initiation & Practice',
      img: '/images/portrait.jpg',
      imgAlt: 'Deepak Tantrik, Mayong tantra practitioner initiated at Kamakhya Temple, Guwahati',
      p: [
        'Deepak Tantrik\'s journey began in the ancient, sacred lands of Mayong and Kamakhya Temple, Assam. Born into a seven-generation family of tantrik practitioners, he was introduced to the mysteries of Vedic astrology and spiritual healing from a very young age. His early years were spent mastering complex mantras, rituals, and the science of cosmic energies under the guidance of elder masters in the family tradition.',
        'He has practised for more than 25 years and works with clients from Assam and other parts of India. People travel to Guwahati and Mayong for consultations, and many consult by phone or WhatsApp from across India and abroad.',
        'The practice is presented as ethical and non-harmful: it is used for protection and repair, not for harming anyone. It is rooted in Jyotish and the Mayong family tradition, and it does not replace medical, legal, or financial advice.',
        'A consultation is a conversation about what is actually happening. If a remedy is appropriate, it is explained and quoted before anything begins. No outcome is guaranteed, and the limits are stated before you commit.',
      ],
    },

    // This REPLACES the block that was duplicated verbatim on about, services,
    // contact and every service page in v3. Each page now has its own copy.
    deep: [
      {
        h2: 'Lineage, Training and Limits — The Verifiable Credentials',
        p: [
          'Deepak Tantrik was born in Mayong, Assam, into a family that has practised tantra for seven generations. He later moved to Guwahati and received formal diksha at Kamakhya Temple (Shakti Peetha). His practice is based on both locations, and the two are treated as one tradition rather than as competing claims.',
          '<strong>Verifiable credentials:</strong>',
          '• <strong>Seven-generation Mayong lineage</strong> — family has practised in Mayong, Morigaon for 7 generations, verifiable through local elders and community records.',
          '• <strong>Kamakhya Temple diksha</strong> — formal initiation at the Shakti Peetha on Nilachal Hill, Guwahati.',
          '• <strong>Two physical addresses</strong> — Kamakhya Temple office (Malakhuwa, Guwahati 781010) and Mayong Ashram (Morigaon 782411), both walk-in.',
          '• <strong>One direct phone number</strong> — +91 9706801250 reaches the practitioner directly, no call centre, no agents.',
          '• <strong>Free first consultation</strong> — honest assessment, no obligation, no upfront payment.',
          '',
          'The work covers relationship and marriage problems, family conflict, business difficulties, childlessness, and situations described as a negative presence. It is rooted in Jyotish and the Mayong family tradition. The practice does not promise guaranteed results, and it does not claim to replace medical, legal, or financial advice. Those limits are stated here because they are part of how the work is done.',
        ],
      },
      {
        h2: 'Born in Mayong, Empowered at Kamakhya — The Dual Authority',
        p: [
          'Deepak Tantrik\'s family has practised in Mayong for seven generations. The name Mayong is traditionally linked to maya, or illusion, and the families there grew up with the sacred and the supernatural as ordinary parts of life. He was trained by his elders in assessment, protection, and ritual, and he continues to work from the family ashram.',
          'He later moved to Guwahati and received formal diksha at Kamakhya Temple, which joined the family lineage with the temple tradition. Clients contact him from Assam and from other parts of India. The combination of the two locations is the practical basis of the practice, not a claim of exclusivity.',
          '<strong>Why dual authority matters:</strong>',
          '• <strong>Kamakhya (Shakti Peetha):</strong> Remedies tied to the goddess\'s creative/protective power — black magic removal, vashikaran, santan puja, protective kavach.',
          '• <strong>Mayong (Lineage Capital):</strong> Generational remedies, nakshatra dosha, palm-leaf tradition, long-term mantra sadhana, family karma resolution.',
          '• The choice of location is made during assessment based on what the case requires — not by default.',
        ],
      },
      {
        h2: 'What the Practice Does and Does Not Claim — Transparent Boundaries',
        p: [
          'The practice has run for more than 25 years, and clients come from Assam and from other parts of India. Consultations are confidential as a working rule, not as a marketing promise. The two locations allow the work to be matched to the case: Kamakhya for the temple practice, Mayong for the family tradition. What is not offered is a generic remedy applied to every problem.',
          '<strong>What we do:</strong> Honest assessment, specific remedies where appropriate, transparent pricing, confidentiality, verifiable credentials.',
          '<strong>What we do NOT do:</strong> Guarantee results, promise mind control, claim to cure medical conditions, replace professional advice (medical/legal/financial), accept payment before assessment, perform negative/harmful rituals.',
          '<strong>Ethical commitment:</strong> If the honest answer is that you need a doctor, a lawyer, or a different kind of help, you will be told that instead of being sold a remedy.',
        ],
      },
      {
        h2: 'The Mayong Lineage — Seven Generations of Living Tradition',
        p: [
          'The Mayong lineage is not a marketing story — it is a living family tradition. For seven generations, the family has practised in Mayong, Morigaon, preserving:',
          '• Oral transmission of mantras, rituals, and assessment methods',
          '• Palm-leaf manuscripts (some held by the family, some in the Mayong Central Museum)',
          '• Practical application for protection, healing, and conflict resolution',
          '• Ethical framework: used for welfare, never for harm',
          '',
          'Deepak Tantrik is the current holder of this lineage. The knowledge is passed through practice, not performance. Clients sometimes ask to see the lineage — local elders in Mayong and Morigaon can verify the family\'s continuous practice.',
        ],
      },
      {
        h2: 'Kamakhya Temple Diksha — Formal Initiation at the Shakti Peetha',
        p: [
          'Kamakhya Temple on Nilachal Hill is one of the 51 Shakti Peethas, where the yoni of Goddess Sati fell. Formal diksha here means:',
          '• Initiation into the Shakta Tantra tradition (Goddess as supreme)',
          '• Authority to perform remedies tied to the Shakti Peetha',
          '• Connection to the Das Mahavidya tradition (10 Wisdom Goddesses)',
          '• Recognition within the practitioner community at Kamakhya',
          '',
          'This diksha is not a certificate you download — it is a living transmission from guru to disciple, recognised by the temple\'s hereditary priests and practitioner community. It is the basis for remedies performed at the Kamakhya Temple office.',
        ],
      },
    ],

    faqs: [
      {
        q: 'How long has Deepak Tantrik been practising?',
        a: 'Over 25 years. He belongs to a seven-generation family tantra lineage in Mayong and received formal diksha at the Kamakhya Temple, Guwahati.',
      },
      {
        q: 'Is Deepak Tantrik a genuine Mayong tantra practitioner?',
        a: 'Yes. His family has practised tantra in Mayong, Morigaon for seven generations, which local elders can verify, and he holds formal initiation from the Kamakhya Temple. His practice is traditional and lineage-based.',
      },
      {
        q: 'Does Deepak Tantrik guarantee results?',
        a: 'No genuine practitioner can guarantee a specific outcome, and he will not claim to. What he does commit to is an honest assessment of your situation, a clear explanation of what a remedy can and cannot achieve, transparent pricing before any work begins, and strict confidentiality.',
      },
      {
        q: 'Can I verify the Mayong lineage?',
        a: 'Yes. Local elders in Mayong and Morigaon can verify the family\'s seven-generation continuous practice. The family is known in the community for their traditional work.',
      },
      {
        q: 'What is Kamakhya diksha?',
        a: 'Formal initiation into the Shakta Tantra tradition at the Kamakhya Temple (Shakti Peetha). It grants authority to perform remedies tied to the Shakti Peetha and connection to the Das Mahavidya tradition. It is a living guru-disciple transmission, not a downloadable certificate.',
      },
      {
        q: 'Does Deepak Tantrik do online consultations?',
        a: 'Yes. The first consultation is free by phone/WhatsApp on +91 9706801250. Remedies (if needed) are performed at the appropriate location on your behalf with photo/video confirmation.',
      },
    ],
    testimonial: null,
    related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya', 'verify', 'mayong-to-kamakhya-distance'],

    hi: {
      title: 'मायोंग तंत्र आचार्य दीपक तांत्रिक के बारे में | 25+ वर्ष',
      desc:
        'मायोंग तंत्र आचार्य दीपक तांत्रिक: 7वीं पीढ़ी वंश, कामाख्या दीक्षा, 25+ वर्ष अभ्यास। दो पते, एक नंबर। +91 9706801250 पर कॉल करें।',
      keywords: [
        'दीपक तांत्रिक के बारे में',
        'मायोंग तंत्र विशेषज्ञ',
        'असली असम तांत्रिक',
        'कामाख्या मंदिर तांत्रिक',
        'मायोंग के सर्वश्रेष्ठ तांत्रिक',
        'मायोंग तांत्रिक कांटैक्ट नंबर',
        'दीपक तांत्रिक वंश',
        'कामाख्या दीक्षा',
        'असली तांत्रिक सत्यापन',
      ],
      h1: 'दीपक तांत्रिक के बारे में',
      sub: 'एक असली मायोंग तंत्र आचार्य की यात्रा — जिनका जन्म मायोंग में हुआ, दीक्षा कामाख्या मंदिर (शक्तिपीठ) में, 25+ वर्ष का नैतिक अभ्यास। सत्यापन योग्य प्रमाण, पारदर्शी सीमाएं।',
      lead: {
        h2: 'एक सच्चे वैदिक गुरु की यात्रा — वंश, दीक्षा और अभ्यास',
        img: '/images/portrait.jpg',
        imgAlt: 'दीपक तांत्रिक, मायोंग तंत्र आचार्य, कामाख्या मंदिर गुवाहाटी से दीक्षित',
        p: [
          'दीपक तांत्रिक की यात्रा असम के प्राचीन पवित्र भूमि मायोंग और कामाख्या मंदिर में शुरू हुई। तांत्रिक चिकित्सकों की सात-पीढ़ी वाले परिवार में जन्मे, उन्हें बहुत कम उम्र से ही वैदिक ज्योतिष और आध्यात्मिक चिकित्सा के रहस्यों से परिचित कराया गया। उनके प्रारंभिक वर्ष परिवार की परंपरा में वरिष्ठ गुरुओं के मार्गदर्शन में जटिल मंत्र, अनुष्ठान, और ब्रह्मांडीय ऊर्जा का विज्ञान सीखने में बीते।',
          '25 वर्षों से अधिक के निरंतर अभ्यास के साथ, वे असम और देश के अन्य हिस्सों से आने वाले लोगों का मार्गदर्शन करते हैं। लोग गुवाहाटी और मायोंग दोनों जगह परामर्श के लिए आते हैं, और कई फोन या व्हाट्सएप से पूरे भारत और विदेश से परामर्श लेते हैं।',
          'अभ्यास को नैतिक और हानिरहित के रूप में प्रस्तुत किया गया है: इसका उपयोग सुरक्षा और मरम्मत के लिए किया जाता है, किसी को नुकसान पहुंचाने के लिए नहीं। यह ज्योतिष और मायोंग पारिवारिक परंपरा में निहित है, और यह चिकित्सकीय, कानूनी, या वित्तीय सलाह का विकल्प नहीं है।',
          'एक परामर्श वास्तव में क्या हो रहा है इसके बारे में एक बातचीत है। यदि उपाय उपयुक्त है, तो इसे कुछ भी शुरू होने से पहले समझाया और उद्धृत किया जाता है। कोई परिणाम गारंटीड नहीं है, और सीमाएं प्रतिबद्ध होने से पहले बताई जाती हैं।',
        ],
      },
      deep: [
        {
          h2: 'वंश, प्रशिक्षण और सीमाएं — सत्यापन योग्य प्रमाण',
          p: [
            'दीपक तांत्रिक का जन्म असम के मायोंग में हुआ, एक परिवार में जो सात पीढ़ियों से तंत्र का अभ्यास कर रहा है। बाद में वे गुवाहाटी चले गए और कामाख्या मंदिर (शक्तिपीठ) में औपचारिक दीक्षा प्राप्त की। उनका अभ्यास दोनों स्थानों पर आधारित है, और दोनों को प्रतिस्पर्धी दावों के बजाय एक परंपरा के रूप में माना जाता है।',
            '<strong>सत्यापन योग्य प्रमाण:</strong>',
            '• <strong>सात-पीढ़ी मायोंग वंश</strong> — परिवार ने मोरीगांव के मायोंग में 7 पीढ़ियों तक अभ्यास किया है, स्थानीय बुजुर्गों और सामुदायिक रिकॉर्ड के माध्यम से सत्यापन योग्य।',
            '• <strong>कामाख्या मंदिर दीक्षा</strong> — नीलाचल पहाड़ी, गुवाहाटी पर शक्तिपीठ पर औपचारिक दीक्षा।',
            '• <strong>दो भौतिक पते</strong> — कामाख्या मंदिर कार्यालय (मलाखुवा, गुवाहाटी 781010) और मायोंग आश्रम (मोरीगांव 782411), दोनों वॉक-इन।',
            '• <strong>एक सीधा फोन नंबर</strong> — +91 9706801250 सीधे चिकित्सक तक पहुंचाता है, कोई कॉल सेंटर नहीं, कोई एजेंट नहीं।',
            '• <strong>निःशुल्क पहला परामर्श</strong> — ईमानदार आकलन, कोई बाध्यता नहीं, कोई अग्रिम भुगतान नहीं।',
            '',
            'कार्य में संबंध और विवाह की समस्याएं, पारिवारिक संघर्ष, व्यापार की कठिनाइयां, संतानहीनता, और वे स्थितियां शामिल हैं जिन्हें लोग नकारात्मक या हानिकारक उपस्थिति के रूप में वर्णित करते हैं। यह ज्योतिष और मायोंग पारिवारिक परंपरा में निहित है। अभ्यास गारंटीड परिणाम का वादा नहीं करता, और यह चिकित्सकीय, कानूनी, या वित्तीय सलाह का विकल्प होने का दावा नहीं करता। वे सीमाएं यहां बताई गई हैं क्योंकि वे कार्य करने के तरीके का हिस्सा हैं।',
          ],
        },
        {
          h2: 'मायोंग में जन्म, कामाख्या में सशक्त — दोहरा अधिकार',
          p: [
            'दीपक तांत्रिक का परिवार मायोंग में सात पीढ़ियों से अभ्यास कर रहा है। नाम मायोंग पारंपरिक रूप से माया, या भ्रम से जुड़ा है, और वहां के परिवार पवित्र और अलौकिक को जीवन के सामान्य हिस्सों के रूप में विकसित हुए। उन्होंने अपने बड़ों से आकलन, सुरक्षा, और अनुष्ठान में प्रशिक्षण लिया, और वे पारिवारिक आश्रम से काम करना जारी रखते हैं।',
            'बाद में वे गुवाहाटी चले गए और कामाख्या मंदिर में औपचारिक दीक्षा प्राप्त की, जिससे पारिवारिक वंश मंदिर परंपरा से जुड़ गया। ग्राहक उनसे असम और भारत के अन्य हिस्सों से संपर्क करते हैं। दो स्थानों का संयोजन अभ्यास का व्यावहारिक आधार है, विशिष्टता का दावा नहीं।',
            '<strong>दोहरा अधिकार क्यों मायने रखता है:</strong>',
            '• <strong>कामाख्या (शक्तिपीठ):</strong> देवी की रचनात्मक/सुरक्षात्मक शक्ति से जुड़े उपाय — काला जादू हटाना, वशीकरण, संतान पूजा, सुरक्षा कवच।',
            '• <strong>मायोंग (वंश राजधानी):</strong> पीढ़ीगत उपाय, नक्षत्र दोष, ताड़पत्र परंपरा, दीर्घकालिक मंत्र साधना, पारिवारिक कर्म समाधान।',
            '• स्थान का चुनाव आकलन के दौरान किया जाता है, इस आधार पर कि मामले को क्या चाहिए — डिफ़ॉल्ट रूप से नहीं।',
          ],
        },
        {
          h2: 'अभ्यास क्या करता है और क्या नहीं करता — पारदर्शी सीमाएं',
          p: [
            'अभ्यास 25+ वर्षों से चल रहा है, और ग्राहक असम और भारत के अन्य हिस्सों से आते हैं। परामर्श एक कार्य नियम के रूप में गोपनीय हैं, मार्केटिंग वादा नहीं। दो स्थान कार्य को मामले से मिलाने की अनुमति देते हैं: मंदिर अभ्यास के लिए कामाख्या, पारिवारिक परंपरा के लिए मायोंग। जो पेश नहीं किया जाता वह है हर समस्या पर लागू एक सामान्य उपाय।',
            '<strong>हम क्या करते हैं:</strong> ईमानदार आकलन, जहां उपयुक्त हो विशिष्ट उपाय, पारदर्शी मूल्य निर्धारण, गोपनीयता, सत्यापन योग्य प्रमाण।',
            '<strong>हम क्या <em>नहीं</em> करते:</strong> परिणाम की गारंटी, माइंड कंट्रोल का वादा, चिकित्सकीय स्थिति ठीक करने का दावा, पेशेवर सलाह (चिकित्सकीय/कानूनी/वित्तीय) का विकल्प, आकलन से पहले भुगतान स्वीकार करना, नकारात्मक/हानिकारक अनुष्ठान करना।',
            '<strong>नैतिक प्रतिबद्धता:</strong> यदि ईमानदार उत्तर यह है कि आपको एक डॉक्टर, एक वकील, या एक अलग तरह की मदद की जरूरत है, तो आपको वही बताया जाएगा — उपाय बेचने के बजाय।',
          ],
        },
        {
          h2: 'मायोंग वंश — जीवित परंपरा की सात पीढ़ियां',
          p: [
            'मायोंग वंश एक मार्केटिंग कहानी नहीं है — यह एक जीवित पारिवारिक परंपरा है। सात पीढ़ियों के लिए, परिवार ने मोरीगांव के मायोंग में अभ्यास किया है, संरक्षित करते हुए:',
            '• मंत्रों, अनुष्ठानों, और आकलन विधियों का मौखिक संचरण',
            '• ताड़पत्र पांडुलिपियां (कुछ परिवार के पास, कुछ मायोंग केंद्रीय संग्रहालय में)',
            '• सुरक्षा, उपचार, और संघर्ष समाधान के लिए व्यावहारिक अनुप्रयोग',
            '• नैतिक ढांचा: कल्याण के लिए उपयोग, कभी नुकसान के लिए नहीं',
            '',
            'दीपक तांत्रिक इस वंश के वर्तमान धारक हैं। ज्ञान अभ्यास के माध्यम से पारित होता है, प्रदर्शन के माध्यम से नहीं। ग्राहक कभी-कभी वंश देखने के लिए कहते हैं — मायोंग और मोरीगांव के स्थानीय बुजुर्ग परिवार के निरंतर अभ्यास को सत्यापित कर सकते हैं।',
          ],
        },
        {
          h2: 'कामाख्या मंदिर दीक्षा — शक्तिपीठ पर औपचारिक दीक्षा',
          p: [
            'नीलाचल पहाड़ी पर स्थित कामाख्या मंदिर 51 शक्तिपीठों में से एक है, जहां देवी सती की योनि गिरी। यहां औपचारिक दीक्षा का अर्थ है:',
            '• शाक्त तंत्र परंपरा में दीक्षा (देवी को परम मानकर)',
            '• शक्तिपीठ से जुड़े उपाय करने का अधिकार',
            '• दस महाविद्या परंपरा (10 बुद्धि देवियां) से संबंध',
            '• कामाख्या के चिकित्सक समुदाय में मान्यता',
            '',
            'यह दीक्षा कोई डाउनलोड करने योग्य प्रमाणपत्र नहीं है — यह गुरु से शिष्य तक एक जीवित संचरण है, जिसे मंदिर के वंशानुगत पुजारियों और चिकित्सक समुदाय द्वारा मान्यता प्राप्त है। यह कामाख्या मंदिर कार्यालय में किए जाने वाले उपायों का आधार है।',
          ],
        },
      ],
      faqs: [
        {
          q: 'दीपक तांत्रिक कितने वर्षों से अभ्यास कर रहे हैं?',
          a: '25 वर्षों से अधिक। वे मायोंग में सात-पीढ़ी पारिवारिक तंत्र वंश से हैं और उन्हें कामाख्या मंदिर, गुवाहाटी से औपचारिक दीक्षा मिली है।',
        },
        {
          q: 'क्या दीपक तांत्रिक असली मायोंग तंत्र आचार्य हैं?',
          a: 'हां। उनका परिवार मोरीगांव के मायोंग में सात पीढ़ियों से तंत्र का अभ्यास कर रहा है, जिसे स्थानीय बुजुर्ग सत्यापित कर सकते हैं, और उनके पास कामाख्या मंदिर से औपचारिक दीक्षा भी है। उनका अभ्यास पारंपरिक और वंश-आधारित है।',
        },
        {
          q: 'क्या दीपक तांत्रिक परिणाम की गारंटी देते हैं?',
          a: 'कोई असली चिकित्सक किसी विशेष परिणाम की गारंटी नहीं दे सकता और वे ऐसा दावा नहीं करते। वे यह प्रतिबद्ध करते हैं कि आपकी स्थिति का ईमानदार आकलन करेंगे, उपाय की सीमा स्पष्ट बताएंगे, कार्य शुरू होने से पहले शुल्क पारदर्शिता से बताएंगे, और गोपनीयता बनाए रखेंगे।',
        },
        {
          q: 'क्या मैं मायोंग वंश को सत्यापित कर सकता हूँ?',
          a: 'हां। मायोंग और मोरीगांव के स्थानीय बुजुर्ग परिवार के सात-पीढ़ी निरंतर अभ्यास को सत्यापित कर सकते हैं। समुदाय में परिवार अपने पारंपरिक कार्य के लिए जाना जाता है।',
        },
        {
          q: 'कामाख्या दीक्षा क्या है?',
          a: 'कामाख्या मंदिर (शक्तिपीठ) पर शाक्त तंत्र परंपरा में औपचारिक दीक्षा। यह शक्तिपीठ से जुड़े उपाय करने का अधिकार और दस महाविद्या परंपरा से संबंध देती है। यह एक जीवित गुरु-शिष्य संचरण है, डाउनलोड करने योग्य प्रमाणपत्र नहीं।',
        },
        {
          q: 'क्या दीपक तांत्रिक ऑनलाइन परामर्श देते हैं?',
          a: 'हां। पहला परामर्श +91 9706801250 पर फोन/व्हाट्सएप द्वारा निःशुल्क है। उपाय (यदि आवश्यक) उपयुक्त स्थान पर आपकी ओर से किए जाते हैं, फोटो/वीडियो पुष्टि के साथ।',
        },
      ],
      testimonial: null,
      related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya', 'verify', 'mayong-to-kamakhya-distance'],
    },
  },

  // =====================================================================
  servicesPage: {
    slug: 'services',
    file: 'services',
    kind: 'default',
    priority: '0.9',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Tantrik Services in Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Tantrik services in Kamakhya & Mayong: black magic, love problems, vashikaran, business, childlessness, kundli. 25+ years. Free consult. +91 9706801250',
    keywords: [
      'tantrik services kamakhya',
      'tantrik in guwahati',
      'best tantrik in kamakhya',
      'mayong tantrik services',
      'kamakhya mandir tantrik puja',
      'kamakhya tantrik contact number',
      'assam tantrik',
      'tantrik services mayong',
      'spiritual remedies kamakhya',
      'genuine tantrik services',
    ],
    h1: 'Our Spiritual Services — Performed Personally by Deepak Tantrik',
    sub: 'Every remedy below is performed at the Kamakhya Temple, Guwahati or the Mayong Ashram, Assam, by Deepak Tantrik personally. Free first consultation. No assistants, no agents, no packages.',

    // Blurbs here, one line per service, in the order they should render.
    // Titles are pulled from each service's own page so the hub can never drift.
    order: [
      'love-problem-solution-kamakhya',
      'husband-wife-dispute-mayong',
      'black-magic-removal-kamakhya',
      'vashikaran-specialist-mayong',
      'business-problem-solution',
      'childless-problem-solution',
      'evil-eye-removal',
      'kundli-consultation',
      'best-tantrik-mayong',
      'tantrik-baba-guwahati',
    ],

    deep: [
      {
        h2: 'Which Remedy Fits Your Situation? — A Decision Guide',
        p: [
          'Most people arrive unsure which service they need, and that is a reasonable place to start. The remedies below cover the situations that account for the overwhelming majority of consultations:',
          '<strong>Relationship & Marriage:</strong> Love problem solution, husband-wife dispute, vashikaran (for existing bonds with obstructions).',
          '<strong>Protection & Removal:</strong> Black magic removal, evil eye/nazar removal, protective kavach.',
          '<strong>Life Direction:</strong> Business problem solution (Vastu, muhurat), childless problem solution (nakshatra dosha, timing), kundli consultation (marriage, career, timing).',
          '<strong>Location-Based:</strong> Best tantrik in Mayong (lineage), Tantrik baba in Guwahati (Kamakhya temple practice).',
          '',
          'If your situation does not obviously match one of these, <a href="/contact">contact Deepak Tantrik</a> and describe what is happening. He will tell you honestly whether a remedy is appropriate, which one, and what it can realistically achieve. Nobody is ever charged for that assessment.',
        ],
      },
      {
        h2: 'What Happens at Your First Consultation — The Honest Process',
        p: [
          'The first consultation is <strong>free</strong> and carries <strong>no obligation</strong>. It begins with your situation in your own words, followed by astrological reading of your kundli where relevant, and then a plain explanation of what is causing the difficulty and what a remedy would involve.',
          '<strong>Fees are quoted in full before anything begins</strong>, and the number on this site (+91 9706801250) reaches Deepak Tantrik directly, with no middleman adding a commission.',
          'Rituals are performed in person, at the Kamakhya Temple in Guwahati or at the Mayong Ashram in Morigaon, depending on which is appropriate for the case. You are told in advance where and when, and what to bring.',
          '<strong>Remote option:</strong> For clients outside Assam, the remedy is performed at the appropriate location on your behalf. You receive photo/video confirmation. No travel needed.',
        ],
      },
      {
        h2: 'Why the Location Matters as Much as the Ritual — Kamakhya vs Mayong',
        p: [
          'The same ritual performed in an ordinary room and the same ritual performed at a Shakti Peetha are not equivalent. Kamakhya is one of the 51 Shakti Peethas and a major seat of Shakti in the region; Mayong has a long association with tantra in Assamese tradition, and its palm-leaf texts are part of that history. Deepak Tantrik holds a Mayong family lineage and formal initiation at Kamakhya, so he can draw on both.',
          '<strong>Kamakhya Temple (Malakhuwa, Guwahati 781010):</strong> Shakti Peetha authority remedies — black magic removal tied to site, vashikaran using temple power, santan puja, protective kavach, muhurat selection for launches.',
          '<strong>Mayong Ashram (Morigaon 782411):</strong> Seven-generation lineage authority — generational nakshatra dosha, palm-leaf tradition mantras, long-term mantra sadhana, family karma resolution, deep black magic workings.',
          '<strong>The choice is made during assessment</strong> — you are told which location and why before any travel. This is also the practical reason <a href="/best-tantrik-mayong">the best tantrik in Mayong</a> and the best tantrik in Kamakhya can often be the same person, and why clients travelling from outside Assam frequently ask about the <a href="/mayong-to-kamakhya-distance">Mayong to Kamakhya distance</a> before they visit. It is about 80 kilometres, and he practises at both ends.',
        ],
      },
      {
        h2: 'Fee Transparency — No Packages, No Surprises',
        p: [
          '<strong>First consultation: FREE</strong> — honest assessment, no obligation.',
          '<strong>If remedy indicated:</strong> Fixed fee quoted upfront before any work begins. Fee depends on remedy type, location, complexity, materials, time.',
          '<strong>No monthly packages</strong>, no percentage of income, no "top-up" fees, no bundles.',
          '<strong>Fee does not change</strong> after you agree. Payment directly to practitioner — no agents, no intermediaries, no third-party links.',
          '<strong>If assessment says no remedy needed:</strong> You pay nothing. The consultation was free.',
        ],
      },
    ],

    faqs: [
      {
        q: 'Do you perform the rituals yourself?',
        a: 'Yes. Every remedy on this page is performed by Deepak Tantrik personally. There are no assistants carrying out the work and no agents taking a commission. Calling +91 9706801250 reaches him directly.',
      },
      {
        q: 'Where are rituals performed?',
        a: 'In person, at either the Kamakhya Temple in Malakhuwa, Guwahati (pin 781010) or the Mayong Ashram in Morigaon (pin 782411). Which one is used depends on the remedy, and you are told in advance.',
      },
      {
        q: 'Is the first consultation really free?',
        a: 'Yes, and there is no obligation to proceed afterwards. During it you get an honest assessment of your situation and a full explanation of cost. If a remedy is not appropriate, he will say so.',
      },
      {
        q: 'Can I get a remedy without visiting?',
        a: 'Yes. First consultation is by phone/WhatsApp. Remedies (if needed) are performed at the appropriate location on your behalf with photo/video confirmation. Many clients never visit.',
      },
      {
        q: 'Do you sell packages or monthly plans?',
        a: 'No. There are no packages, no monthly arrangements, no bundles. Each remedy is quoted as a fixed amount. The first consultation is free.',
      },
      {
        q: 'How do I know which service I need?',
        a: 'Describe your situation on the free call (+91 9706801250). The assessment will tell you which remedy (if any) is appropriate. You are not expected to know in advance.',
      },
    ],
    testimonial: null,
    related: ['black-magic-removal-kamakhya', 'love-problem-solution-kamakhya', 'vashikaran-specialist-mayong', 'husband-wife-dispute-mayong', 'business-problem-solution', 'childless-problem-solution', 'evil-eye-removal', 'kundli-consultation'],

    hi: {
      title: 'कामाख्या और मायोंग में तांत्रिक सेवाएं | दीपक तांत्रिक',
      desc:
        'कामाख्या और मायोंग में तांत्रिक सेवाएं: काला जादू, प्रेम समस्या, वशीकरण, व्यापार, संतान दोष, कुंडली। 25+ वर्ष। निःशुल्क परामर्श। +91 9706801250',
      keywords: [
        'कामाख्या में तांत्रिक सेवाएं',
        'गुवाहाटी में तांत्रिक',
        'कामाख्या में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग तांत्रिक सेवाएं',
        'कामाख्या मंदिर तांत्रिक पूजा',
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'असम तांत्रिक',
        'मायोंग तांत्रिक सेवाएं',
        'आध्यात्मिक उपाय कामाख्या',
        'असली तांत्रिक सेवाएं',
      ],
      h1: 'हमारी आध्यात्मिक सेवाएं — दीपक तांत्रिक द्वारा व्यक्तिगत रूप से की जाती हैं',
      sub: 'नीचे दी गई हर सेवा दीपक तांत्रिक द्वारा व्यक्तिगत रूप से कामाख्या मंदिर, गुवाहाटी या मायोंग आश्रम, असम में की जाती है। निःशुल्क पहला परामर्श। कोई सहायक नहीं, कोई एजेंट नहीं, कोई पैकेज नहीं।',
      deep: [
        {
          h2: 'आपकी स्थिति के लिए कौन सा उपाय उपयुक्त है? — एक निर्णय गाइड',
          p: [
            'अधिकांश लोग अनिश्चित होते हैं कि उन्हें किस सेवा की आवश्यकता है, और यह एक उचित शुरुआत है। नीचे दिए उपाय उन स्थितियों को कवर करते हैं जो परामर्श के विशाल बहुमत का हिस्सा हैं:',
            '<strong>संबंध और विवाह:</strong> प्रेम समस्या समाधान, पति-पत्नी विवाद, वशीकरण (मौजूदा बंधन में बाधा के लिए)।',
            '<strong>सुरक्षा और हटाना:</strong> काला जादू हटाना, बुरी नज़र/नज़र हटाना, सुरक्षा कवच।',
            '<strong>जीवन दिशा:</strong> व्यापार समस्या समाधान (वास्तु, मुहूर्त), संतान समस्या समाधान (नक्षत्र दोष, समय), कुंडली परामर्श (विवाह, करियर, समय)।',
            '<strong>स्थान-आधारित:</strong> मायोंग में सर्वश्रेष्ठ तांत्रिक (वंश), गुवाहाटी में तांत्रिक बाबा (कामाख्या मंदिर अभ्यास)।',
            '',
            'यदि आपकी स्थिति इनमें से स्पष्ट रूप से मेल नहीं खाती, तो <a href="/hi/contact">दीपक तांत्रिक से संपर्क करें</a> और बताएं कि क्या हो रहा है। वे ईमानदारी से बताएंगे कि उपाय उपयुक्त है या नहीं, कौन सा, और वह वास्तव में क्या हासिल कर सकता है। इस मूल्यांकन के लिए कभी भी कोई शुल्क नहीं लिया जाता।',
          ],
        },
        {
          h2: 'पहले परामर्श में क्या होता है — ईमानदार प्रक्रिया',
          p: [
            'पहला परामर्श <strong>निःशुल्क</strong> है और <strong>कोई बाध्यता नहीं</strong> रखता। यह आपकी स्थिति को आपके अपने शब्दों में सुनने से शुरू होता है, जहां प्रासंगिक हो वहां आपकी कुंडली का ज्योतिषीय पठन, और फिर इस बात की स्पष्ट व्याख्या कि कठिनाई का कारण क्या है और एक उपाय में क्या शामिल होगा।',
            '<strong>शुल्क कुछ भी शुरू होने से पहले पूरी तरह बताया जाता है</strong>, और इस साइट पर दिया नंबर (+91 9706801250) सीधे दीपक तांत्रिक तक पहुंचाता है, बीच में कोई बिचौलिया कमीशन नहीं।',
            'अनुष्ठान व्यक्तिगत रूप से किए जाते हैं, गुवाहाटी के कामाख्या मंदिर या मोरीगांव के मायोंग आश्रम में, यह इस पर निर्भर करता है कि मामले के लिए कौन सा उपयुक्त है। आपको पहले ही बता दिया जाता है कि कहां और कब, और क्या लाना है।',
            '<strong>दूरस्थ विकल्प:</strong> असम के बाहर के ग्राहकों के लिए, उपाय उपयुक्त स्थान पर आपकी ओर से किया जाता है। आपको फोटो/वीडियो पुष्टि मिलती है। यात्रा की आवश्यकता नहीं।',
          ],
        },
        {
          h2: 'क्यों स्थान अनुष्ठान जितना मायने रखता है — कामाख्या बनाम मायोंग',
          p: [
            'एक सामान्य कमरे में किया गया वही अनुष्ठान और शक्ति पीठ पर किया गया वही अनुष्ठान समतुल्य नहीं होते। कामाख्या 51 शक्ति पीठों में से एक है और इस क्षेत्र में शक्ति का प्रमुख स्थान है; मायोंग असम की तंत्र परंपरा से जुड़ा है, और उसके ताड़पत्र ग्रंथ इस परंपरा का हिस्सा हैं। दीपक तांत्रिक के पास मायोंग का पारिवारिक वंश और कामाख्या की औपचारिक दीक्षा दोनों हैं, इसलिए वे दोनों पर भरोसा कर सकते हैं।',
            '<strong>कामाख्या मंदिर (मलाखुवा, गुवाहाटी 781010):</strong> शक्तिपीठ अधिकार उपाय — स्थान से जुड़ा काला जादू हटाना, मंदिर शक्ति का उपयोग करके वशीकरण, संतान पूजा, सुरक्षा कवच, लॉन्च के लिए मुहूर्त चयन।',
            '<strong>मायोंग आश्रम (मोरीगांव 782411):</strong> सात-पीढ़ी वंश अधिकार — पीढ़ीगत नक्षत्र दोष, ताड़पत्र परंपरा मंत्र, दीर्घकालिक मंत्र साधना, पारिवारिक कर्म समाधान, गहरे काला जादू कार्य।',
            '<strong>चुनाव आकलन के दौरान किया जाता है</strong> — किसी भी यात्रा से पहले आपको बताया जाता है कि कौन सा स्थान और क्यों। यही वह व्यावहारिक कारण भी है कि <a href="/hi/best-tantrik-mayong">मायोंग के सर्वश्रेष्ठ तांत्रिक</a> और कामाख्या में सर्वश्रेष्ठ तांत्रिक अक्सर एक ही व्यक्ति हो सकते हैं, और यह भी कि असम से बाहर से आने वाले ग्राहक आने से पहले <a href="/hi/mayong-to-kamakhya-distance">मायोंग से कामाख्या दूरी</a> पूछते हैं। यह लगभग 80 किलोमीटर है, और वे दोनों छोरों पर अभ्यास करते हैं।',
          ],
        },
        {
          h2: 'शुल्क पारदर्शिता — कोई पैकेज नहीं, कोई आश्चर्य नहीं',
          p: [
            '<strong>पहला परामर्श: निःशुल्क</strong> — ईमानदार आकलन, कोई बाध्यता नहीं।',
            '<strong>यदि उपाय संकेतित हो:</strong> निश्चित शुल्क कुछ भी शुरू होने से पहले पहले से बताया जाता है। शुल्क उपाय प्रकार, स्थान, जटिलता, सामग्री, समय पर निर्भर करता है।',
            '<strong>कोई मासिक पैकेज नहीं</strong>, आय का कोई प्रतिशत नहीं, "टॉप-अप" शुल्क नहीं, कोई बंडल नहीं।',
            '<strong>सहमति के बाद शुल्क नहीं बदलता</strong>। भुगतान सीधे चिकित्सक को — कोई एजेंट नहीं, कोई बिचौलिया नहीं, कोई थर्ड-पार्टी लिंक नहीं।',
            '<strong>यदि आकलन कहे उपाय की जरूरत नहीं:</strong> आप कुछ नहीं देते। परामर्श निःशुल्क था।',
          ],
        },
      ],
      faqs: [
        {
          q: 'क्या आप अनुष्ठान स्वयं करते हैं?',
          a: 'हां। इस पृष्ठ पर दी गई हर सेवा दीपक तांत्रिक व्यक्तिगत रूप से करते हैं। कोई सहायक कार्य नहीं करता और कोई एजेंट कमीशन नहीं लेता। +91 9706801250 पर कॉल करने पर आप सीधे उनसे जुड़ते हैं।',
        },
        {
          q: 'अनुष्ठान कहां किए जाते हैं?',
          a: 'व्यक्तिगत रूप से, गुवाहाटी के मलाखुवा में कामाख्या मंदिर (पिन 781010) या मोरीगांव के मायोंग आश्रम (पिन 782411) में। कौन सा उपयोग होगा यह उपाय पर निर्भर करता है, और आपको पहले बता दिया जाता है।',
        },
        {
          q: 'क्या पहली बातचीत वाकई निःशुल्क है?',
          a: 'हां, और उसके बाद कोई बाध्यता नहीं है। इसमें आपको अपनी स्थिति का ईमानदार आकलन और लागत का पूर्ण विवरण मिलता है। यदि कोई उपाय उपयुक्त नहीं है, तो वे यह कहेंगे।',
        },
        {
          q: 'क्या मैं बिना यात्रा किए उपाय प्राप्त कर सकता हूँ?',
          a: 'हां। पहला परामर्श फोन/व्हाट्सएप पर। उपाय (यदि आवश्यक) उपयुक्त स्थान पर आपकी ओर से किए जाते हैं, फोटो/वीडियो पुष्टि के साथ। कई ग्राहक कभी नहीं आते।',
        },
        {
          q: 'क्या आप पैकेज या मासिक योजनाएं बेचते हैं?',
          a: 'नहीं। कोई पैकेज नहीं, कोई मासिक व्यवस्था नहीं, कोई बंडल नहीं। प्रत्येक उपाय एक निश्चित राशि के रूप में उद्धृत किया जाता है। पहला परामर्श निःशुल्क है।',
        },
        {
          q: 'मुझे कैसे पता चलेगा कि मुझे कौन सी सेवा चाहिए?',
          a: 'निःशुल्क कॉल (+91 9706801250) पर अपनी स्थिति बताएं। आकलन आपको बताएगा कि कौन सा उपाय (यदि कोई) उपयुक्त है। आपको पहले से जानने की उम्मीद नहीं है।',
        },
      ],
      testimonial: null,
      related: ['black-magic-removal-kamakhya', 'love-problem-solution-kamakhya', 'vashikaran-specialist-mayong', 'husband-wife-dispute-mayong', 'business-problem-solution', 'childless-problem-solution', 'evil-eye-removal', 'kundli-consultation'],
    },
  },

  // =====================================================================
  contact: {
    slug: 'contact',
    file: 'contact',
    kind: 'default',
    priority: '0.95',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Kamakhya Tantrik Contact Number | Deepak Tantrik',
    desc:
      'Kamakhya & Mayong tantrik contact number: +91 9706801250. Call or WhatsApp for free consultation. No assistants, no call centre, direct access.',
    keywords: [
      'kamakhya tantrik contact number',
      'kamakhya mandir tantrik contact number',
      'mayong tantrik contact number',
      'mayong assam tantrik contact number whatsapp number',
      'assam tantrik contact number',
      'kamakhya best tantrik contact number',
      'tantrik in guwahati',
      'deepak tantrik phone number',
      'kamakhya temple contact',
      'mayong ashram contact',
    ],
    h1: 'Contact Deepak Tantrik',
    sub: 'One number reaches him directly, at both the Kamakhya Temple office in Guwahati and the Mayong Ashram in Assam. Free first consultation. No middlemen.',

    lead: {
      h2: 'Get in Touch with Deepak Tantrik — Direct, Free, No Obligation',
      p: [
        'The kamakhya tantrik contact number and the mayong assam tantrik contact number are the same number, because there is only one practitioner: <strong>+91 9706801250</strong>. Call it or WhatsApp it and you reach Deepak Tantrik directly. There is no assistant, no call centre, and no agent taking a cut of any fee.',
        'Do not suffer in silence. The ancient wisdom of Kamakhya and Mayong has the power to address many difficult problems, but only if it is applied correctly to your situation. The first consultation is <strong>free</strong> and carries <strong>no obligation</strong>. Use it.',
      ],
    },

    form: {
      title: 'Send a Message',
      name: 'Your Name',
      phone: 'Your Phone Number',
      select: 'Select Problem',
      desc: 'Describe your problem briefly',
      btn: 'Request a Free Consultation',
      note: 'This form does not submit anywhere yet. Please call or WhatsApp +91 9706801250 for the fastest response, or email deepaktantrik@assamtantrik.co.',
    },

    // Grown deliberately: on the live site this page was 373 words, the
    // thinnest on the site, while carrying the highest commercial intent.
    deep: [
      {
        h2: 'Both Locations, One Number — Walk-In Addresses',
        p: [
          'Deepak Tantrik practises at <strong>two physical locations</strong> and both are walk-in:',
          '<strong>1. Kamakhya Temple Office:</strong> Malakhuwa, Guwahati, Assam 781010 — a short walk from the temple on Nilachal Hill.',
          '<strong>2. Mayong Ashram:</strong> Mayong, Morigaon, Assam 782411 — about 80 kilometres from Guwahati (1 hr 50 min by road).',
          '',
          'Because the kamakhya mandir tantrik contact number and the mayong assam tantrik contact number WhatsApp number are both <strong>+91 9706801250</strong>, you do not need to work out which location suits you. Describe the problem, and he will tell you where the remedy should be performed and why.',
        ],
      },
      {
        h2: 'What to Expect When You Call — The Honest Process',
        p: [
          'The first call is a <strong>consultation, not a transaction</strong>. Expect to describe what is happening in your own words, to be asked about how long it has been going on and what has already been tried, and to be asked for your date and time of birth where astrology is relevant. You will then get an <strong>honest assessment</strong> and, if a remedy makes sense, a <strong>clear explanation of what it involves and what it costs</strong>.',
          '<strong>Be aware of red flags:</strong> If a caller demands a large sum before speaking to you, promises results in 24 hours, claims to be the only powerful practitioner, or has no physical address you can visit — that is a warning sign. A genuine kamakhya mandir tantrik and a genuine assam tantrik will give you a lineage, a location, and an honest explanation of what the practice can and cannot do. The guide on <a href="/real-tantrik-astrologer-assam">how to identify a real tantrik in Assam</a> sets out these checks in detail before you pay anyone.',
        ],
      },
      {
        h2: 'What to Have Ready Before You Call — For a Faster, Better Answer',
        p: [
          'The more specific you are, the faster a useful answer is possible. Have to hand:',
          '• Your <strong>full name</strong> and <strong>date of birth</strong> (time and place if known)',
          '• The <strong>phone number</strong> you can be reached on (WhatsApp preferred)',
          '• The <strong>location</strong> where you are calling from (city/country)',
          '• A <strong>short factual description</strong> of the problem — what happened, roughly when it started',
          '• <strong>What you\'ve already tried</strong> — doctors, lawyers, counsellors, other practitioners, remedies',
          '• <strong>For marriage/love cases:</strong> Both partners\' dates of birth (date, time, place)',
          '• <strong>For business cases:</strong> Nature of business, when downturn started, what changed',
          '• <strong>For health/unexplained issues:</strong> Medical reports, tests done, doctors seen',
          '',
          'If your problem involves something unexplained happening in your home, a sudden and sustained change in your circumstances, or illness that doctors have not been able to explain, say so plainly. That pattern is specific and it is worth describing accurately rather than vaguely.',
        ],
      },
      {
        h2: 'Remote Consultation & Remedy — For Clients Outside Assam',
        p: [
          'Many clients are outside Assam or India. The process works the same:',
          '1. <strong>Free consultation</strong> by phone/WhatsApp on +91 9706801250',
          '2. <strong>Assessment</strong> — honest reading of the situation and charts',
          '3. <strong>If remedy indicated:</strong> Performed at Kamakhya Temple or Mayong Ashram on your behalf',
          '4. <strong>Confirmation:</strong> Photo/video of the remedy sent via WhatsApp/email',
          '5. <strong>Follow-up:</strong> Separate conversation, no automatic recurring charges',
          '',
          'No travel needed. The remedy is performed at the appropriate location based on the assessment.',
        ],
      },
      {
        h2: 'Confidentiality — A Working Rule, Not a Promise',
        p: [
          'Everything you discuss is confidential, and this is not a courtesy but a working rule of the practice. Most people who contact a tantra practitioner are dealing with a relationship, a marriage or a family problem, and none of it is discussed with anyone else.',
          '• No visitor is ever asked to be named, photographed, or recorded',
          '• Case details are never published, shared, or used as testimonials',
          '• You will not be recognised if you visit either location',
          '• The phone number +91 9706801250 reaches the practitioner directly — no call centre, no assistant taking messages',
        ],
      },
      {
        h2: 'Red Flags — Before You Pay Anyone, Check These',
        p: [
          '❌ Demands payment before any conversation',
          '❌ Guarantees results in fixed days (3/7/11/21)',
          '❌ Claims to be the "only one" who can help',
          '❌ No physical address, no lineage, no verifiable credentials',
          '❌ Offers to harm, control, or "remove" a specific person',
          '❌ Uses fear language: "you will die," "family destroyed," "time running out"',
          '❌ Asks for payment via unverified link/third party',
          '❌ Cannot be reached directly — only assistants or "managers"',
          '',
          '✅ <strong>Green flags (what Deepak Tantrik offers):</strong> Free first consultation, two physical addresses, seven-generation lineage + Kamakhya diksha, direct phone +91 9706801250, refuses negative work, guarantees nothing, explains limitations, fixed fee quoted upfront.',
        ],
      },
    ],

    faqs: [
      {
        q: 'What is the kamakhya tantrik contact number?',
        a: 'It is +91 9706801250. The same number also serves as the mayong tantrik contact number and the mayong assam tantrik contact number, because Deepak Tantrik practises at both locations. You can call or WhatsApp it directly.',
      },
      {
        q: 'Can I visit in person instead of calling?',
        a: 'Yes. Both locations are walk-in: the office near the Kamakhya Temple at Malakhuwa, Guwahati (pin 781010), and the Mayong Ashram in Morigaon (pin 782411). Calling ahead is still recommended so you do not make a wasted trip.',
      },
      {
        q: 'Is the first consultation free?',
        a: 'Yes, and there is no obligation afterwards. You will get an honest assessment of your situation, a full explanation of cost, and a straight answer if a remedy is not appropriate.',
      },
      {
        q: 'What should I keep ready for the first call?',
        a: 'Your full name, date of birth, phone number, and location, plus a short factual description of the problem, roughly when it started, and anything already tried. For marriage or love matters, both partners\' dates of birth are needed.',
      },
      {
        q: 'Do you offer remote consultation for clients outside India?',
        a: 'Yes. The first consultation is by phone/WhatsApp on +91 9706801250. Remedies (if needed) are performed at the appropriate location on your behalf with photo/video confirmation. Many clients never visit.',
      },
      {
        q: 'Is my information confidential?',
        a: 'Yes. Working rule of the practice. No names, photos, or case details ever published. Direct line to practitioner — no intermediaries.',
      },
      {
        q: 'What are the office hours?',
        a: 'Consultation calls accepted 9 AM – 8 PM IST. For in-person visits, Kamakhya office follows temple hours (5:30 AM – 10 PM), Mayong Ashram by appointment only. Call first to confirm.',
      },
    ],
    testimonial: null,
    related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya', 'verify', 'tantrik-consultation-guide'],

    hi: {
      title: 'कामाख्या तांत्रिक कांटैक्ट नंबर | दीपक तांत्रिक',
      desc:
        'कामाख्या और मायोंग तांत्रिक कांटैक्ट नंबर: +91 9706801250। निःशुल्क परामर्श के लिए कॉल या व्हाट्सएप करें। कोई सहायक नहीं, कोई कॉल सेंटर नहीं, सीधी पहुंच।',
      keywords: [
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'कामाख्या मंदिर तांत्रिक कांटैक्ट नंबर',
        'मायोंग तांत्रिक कांटैक्ट नंबर',
        'मायोंग असम तांत्रिक कांटैक्ट नंबर व्हाट्सएप नंबर',
        'असम तांत्रिक कांटैक्ट नंबर',
        'गुवाहाटी में तांत्रिक',
        'दीपक तांत्रिक फोन नंबर',
        'कामाख्या मंदिर संपर्क',
        'मायोंग आश्रम संपर्क',
      ],
      h1: 'दीपक तांत्रिक से संपर्क करें',
      sub: 'एक ही नंबर उन तक सीधे पहुँचाता है, गुवाहाटी के कामाख्या मंदिर कार्यालय और असम के मायोंग आश्रम, दोनों से। निःशुल्क पहला परामर्श। कोई बिचौलिया नहीं।',
      lead: {
        h2: 'दीपक तांत्रिक से संपर्क करें — सीधा, निःशुल्क, बिना बाध्यता',
        p: [
          'कामाख्या तांत्रिक कांटैक्ट नंबर और मायोंग असम तांत्रिक कांटैक्ट नंबर एक ही नंबर हैं, क्योंकि चिकित्सक एक ही हैं: <strong>+91 9706801250</strong>। इस पर कॉल करें या व्हाट्सएप करें और आप सीधे दीपक तांत्रिक तक पहुँचते हैं। न कोई सहायक, न कोई कॉल सेंटर, और न ही किसी शुल्क का कोई हिस्सा लेने वाला एजेंट।',
          'चुपचाप सहने के बजाय, कामाख्या और मायोंग की प्राचीन बुद्धि आपकी कई कठिन समस्याओं का हल कर सकती है, लेकिन तभी जब वह आपकी स्थिति के अनुसार सही तरीके से लागू की जाए। पहला परामर्श <strong>निःशुल्क</strong> है और <strong>कोई बाध्यता नहीं</strong> रखता। इसका उपयोग करें।',
        ],
      },
      form: {
        title: 'संदेश भेजें',
        name: 'आपका नाम',
        phone: 'आपका फोन नंबर',
        select: 'समस्या चुनें',
        desc: 'अपनी समस्या संक्षेप में बताएं',
        btn: 'निःशुल्क परामर्श का अनुरोध करें',
        note: 'यह फॉर्म अभी कहीं सबमिट नहीं होता। सबसे तेज़ प्रतिक्रिया के लिए +91 9706801250 पर कॉल या व्हाट्सएप करें, या deepaktantrik@assamtantrik.co पर ईमेल करें।',
      },
      deep: [
        {
          h2: 'दो स्थान, एक नंबर — वॉक-इन पते',
          p: [
            'दीपक तांत्रिक <strong>दो भौतिक स्थानों</strong> पर अभ्यास करते हैं और दोनों वॉक-इन हैं:',
            '<strong>1. कामाख्या मंदिर कार्यालय:</strong> मलाखुवा, गुवाहाटी, असम 781010 — नीलाचल पहाड़ी पर मंदिर से थोड़ी पैदल दूरी पर।',
            '<strong>2. मायोंग आश्रम:</strong> मायोंग, मोरीगांव, असम 782411 — गुवाहाटी से लगभग 80 किलोमीटर (1 घंटा 50 मिनट सड़क मार्ग से)।',
            '',
            'चूंकि कामाख्या मंदिर तांत्रिक कांटैक्ट नंबर और मायोंग असम तांत्रिक कांटैक्ट नंबर व्हाट्सएप नंबर दोनों <strong>+91 9706801250</strong> हैं, इसलिए आपको यह निर्धारित नहीं करना है कि कौन सा स्थान उपयुक्त है। समस्या बताइए, और वे बताएंगे कि उपाय कहां किया जाना चाहिए और क्यों।',
          ],
        },
        {
          h2: 'कॉल करने पर क्या अपेक्षा करें — ईमानदार प्रक्रिया',
          p: [
            'पहली कॉल एक <strong>परामर्श है, लेन-देन नहीं</strong>। आपको अपनी ही शब्दों में बताना होगा कि क्या हो रहा है, पूछा जाएगा कि यह कब से चल रहा है और पहले क्या किया गया है, और जहां ज्योतिष प्रासंगिक हो वहां आपकी जन्म तिथि और समय पूछा जाएगा। इसके बाद आपको <strong>ईमानदार आकलन</strong> मिलेगा और, यदि उपाय उपयुक्त हो, तो इसकी <strong>स्पष्ट व्याख्या और लागत</strong>।',
            '<strong>खतरे के संकेतों से अवगत रहें:</strong> यदि कोई कॉलर आपसे बात किए बिना बड़ी रकम मांगता है, 24 घंटे में परिणाम का वादा करता है, दावा करता है कि वह एकमात्र शक्तिशाली चिकित्सक है, या उसका कोई भौतिक पता नहीं है जहां आप जा सकें — वह चेतावनी का संकेत है। असली कामाख्या मंदिर तांत्रिक और असली असम तांत्रिक आपको वंश, स्थान, और उपाय की सीमाएं स्पष्ट बताएंगे। <a href="/hi/real-tantrik-astrologer-assam">असम में असली तांत्रिक की पहचान कैसे करें</a> गाइड उन जांचों को विस्तार से बताती है जो किसी को भुगतान करने से पहले आपको करनी चाहिए।',
          ],
        },
        {
          h2: 'कॉल से पहले क्या तैयार रखें — तेज़ और बेहतर उत्तर के लिए',
          p: [
            'आप जितना विशिष्ट होंगे, उतनी जल्दी उपयोगी उत्तर संभव होगा। साथ रखें:',
            '• आपका <strong>पूरा नाम</strong> और <strong>जन्म तिथि</strong> (समय और स्थान यदि ज्ञात हो)',
            '• वह <strong>फोन नंबर</strong> जिस पर आपसे संपर्क हो सके (व्हाट्सएप प्राथमिकता)',
            '• वह <strong>स्थान</strong> जहां से आप कॉल कर रहे हैं (शहर/देश)',
            '• <strong>समस्या का संक्षिप्त तथ्यात्मक विवरण</strong> — क्या हुआ, लगभग कब शुरू हुआ',
            '• <strong>आपने पहले क्या आजमाया</strong> — डॉक्टर, वकील, काउंसलर, अन्य चिकित्सक, उपाय',
            '• <strong>विवाह/प्रेम मामलों के लिए:</strong> दोनों साथियों की जन्म तिथि (तारीख, समय, स्थान)',
            '• <strong>व्यापार मामलों के लिए:</strong> व्यापार की प्रकृति, गिरावट कब शुरू हुई, क्या बदला',
            '• <strong>स्वास्थ्य/अस्पष्ट मुद्दों के लिए:</strong> मेडिकल रिपोर्ट, किए गए टेस्ट, देखे गए डॉक्टर',
            '',
            'यदि आपकी समस्या में आपके घर में कुछ अस्पष्ट हो रहा है, आपकी परिस्थितियों में अचानक और लगातार बदलाव आया है, या ऐसी बीमारी है जिसका डॉक्टरों ने कोई स्पष्टीकरण नहीं दिया, तो इसे सीधे-सादे तरीके से बताएं। यह पैटर्न विशिष्ट है और इसे सटीक रूप से बताना बेहतर है।',
          ],
        },
        {
          h2: 'दूरस्थ परामर्श और उपाय — असम के बाहर के ग्राहकों के लिए',
          p: [
            'कई ग्राहक असम या भारत के बाहर हैं। प्रक्रिया वही काम करती है:',
            '1. <strong>निःशुल्क परामर्श</strong> फोन/व्हाट्सएप पर +91 9706801250',
            '2. <strong>आकलन</strong> — स्थिति और कुंडलियों का ईमानदार पठन',
            '3. <strong>यदि उपाय संकेतित हो:</strong> कामाख्या मंदिर या मायोंग आश्रम में आपकी ओर से किया जाता है',
            '4. <strong>पुष्टि:</strong> उपाय का फोटो/वीडियो व्हाट्सएप/ईमेल के माध्यम से भेजा जाता है',
            '5. <strong>फॉलो-अप:</strong> अलग बातचीत, कोई स्वचालित आवर्ती शुल्क नहीं',
            '',
            'यात्रा की आवश्यकता नहीं। उपाय आकलन के आधार पर उपयुक्त स्थान पर किया जाता है।',
          ],
        },
        {
          h2: 'गोपनीयता — एक कार्य नियम, वादा नहीं',
          p: [
            'आपसे जो भी चर्चा होती है वह गोपनीय है, और यह कोई शिष्टाचार नहीं बल्कि अभ्यास का कार्य नियम है। तंत्र चिकित्सक से संपर्क करने वाले अधिकांश लोग एक संबंध, एक विवाह या एक पारिवारिक समस्या से जूझ रहे होते हैं, और उनमें से कोई भी किसी और के साथ चर्चा नहीं की जाती।',
            '• किसी आगंतुक को कभी नाम, फोटो, या रिकॉर्डिंग के लिए नहीं कहा जाता',
            '• केस विवरण कभी प्रकाशित, साझा, या प्रशंसापत्र के रूप में उपयोग नहीं किए जाते',
            '• यदि आप किसी स्थान पर जाते हैं तो आपको पहचाना नहीं जाएगा',
            '• फोन नंबर +91 9706801250 सीधे चिकित्सक तक पहुँचाता है — कोई कॉल सेंटर नहीं, कोई सहायक संदेश नहीं लेता',
          ],
        },
        {
          h2: 'खतरे के संकेत — किसी को भुगतान करने से पहले इनकी जांच करें',
          p: [
            '❌ बातचीत से पहले भुगतान की मांग',
            '❌ निश्चित दिनों (3/7/11/21) में परिणाम की गारंटी',
            '❌ "एकमात्र" होने का दावा जो मदद कर सकता है',
            '❌ कोई भौतिक पता नहीं, कोई वंश नहीं, कोई सत्यापन योग्य प्रमाण नहीं',
            '❌ किसी विशिष्ट व्यक्ति को नुकसान पहुंचाने, नियंत्रित करने, या "हटाने" की पेशकश',
            '❌ भय की भाषा: "तुम मर जाओगे," "परिवार नष्ट हो जाएगा," "समय निकल रहा है"',
            '❌ असत्यापित लिंक/तीसरे पक्ष के माध्यम से भुगतान मांगना',
            '❌ सीधे पहुंचा नहीं जा सकता — केवल सहायक या "मैनेजर"',
            '',
            '✅ <strong>हरे झंडे (जो दीपक तांत्रिक देते हैं):</strong> निःशुल्क पहला परामर्श, दो भौतिक पते, सात-पीढ़ी वंश + कामाख्या दीक्षा, सीधा फोन +91 9706801250, नकारात्मक कार्य से इनकार, कोई गारंटी नहीं, सीमाएं बताता है, निश्चित शुल्क पहले से उद्धृत।',
          ],
        },
      ],
      faqs: [
        {
          q: 'कामाख्या तांत्रिक का कांटैक्ट नंबर क्या है?',
          a: 'यह +91 9706801250 है। यही नंबर मायोंग तांत्रिक कांटैक्ट नंबर और मायोंग असम तांत्रिक कांटैक्ट नंबर के रूप में भी काम करता है, क्योंकि दीपक तांत्रिक दोनों स्थानों पर अभ्यास करते हैं। आप सीधे कॉल या व्हाट्सएप कर सकते हैं।',
        },
        {
          q: 'क्या मैं कॉल करने के बजाय सीधे जा सकता हूं?',
          a: 'हां। दोनों स्थान वॉक-इन हैं: कामाख्या मंदिर के पास मलाखुवा, गुवाहाटी में कार्यालय (पिन 781010), और मोरीगांव में मायोंग आश्रम (पिन 782411)। फिर भी पहले कॉल करने की सलाह दी जाती है ताकि आपकी यात्रा व्यर्थ न हो।',
        },
        {
          q: 'क्या पहली बातचीत निःशुल्क है?',
          a: 'हां, और उसके बाद कोई बाध्यता नहीं है। आपको अपनी स्थिति का ईमानदार आकलन, लागत का पूर्ण विवरण, और यदि उपाय उपयुक्त नहीं हो तो सीधा उत्तर मिलेगा।',
        },
        {
          q: 'पहली कॉल के लिए मुझे क्या तैयार रखना चाहिए?',
          a: 'अपना पूरा नाम, जन्म तिथि, फोन नंबर, और स्थान, साथ ही समस्या का संक्षिप्त तथ्यात्मक विवरण, यह लगभग कब से शुरू हुई, और पहले क्या आजमाया गया। विवाह या प्रेम के मामलों में दोनों साथियों की जन्म तिथि आवश्यक है।',
        },
        {
          q: 'क्या आप भारत के बाहर के ग्राहकों के लिए दूरस्थ परामर्श देते हैं?',
          a: 'हां। पहला परामर्श +91 9706801250 पर फोन/व्हाट्सएप द्वारा होता है। उपाय (यदि आवश्यक) उपयुक्त स्थान पर आपकी ओर से किए जाते हैं, फोटो/वीडियो पुष्टि के साथ। कई ग्राहक कभी नहीं आते।',
        },
        {
          q: 'क्या मेरी जानकारी गोपनीय है?',
          a: 'हां। अभ्यास का कार्य नियम। कोई नाम, फोटो, या केस विवरण कभी प्रकाशित नहीं। चिकित्सक तक सीधी लाइन — कोई बिचौलिया नहीं।',
        },
        {
          q: 'कार्यालय समय क्या हैं?',
          a: 'परामर्श कॉल सुबह 9 बजे – रात 8 बजे IST स्वीकार किए जाते हैं। व्यक्तिगत यात्राओं के लिए, कामाख्या कार्यालय मंदिर के समय (सुबह 5:30 – रात 10 बजे) का पालन करता है, मायोंग आश्रम केवल अपॉइंटमेंट पर। पुष्टि के लिए पहले कॉल करें।',
        },
      ],
      testimonial: null,
      related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya', 'verify', 'tantrik-consultation-guide'],
    },
  },
  // =====================================================================
  // The trust page. Both competitors ranking against you (ayushrudhra.com,
  // mayongtantrik.org) run an anti-fraud / "verify official platforms" page
  // and it is the single most important thing neither the technical work nor
  // the reviews can replace. This niche attracts impersonation, and this
  // practitioner has in fact had his name and copy used without permission.
  // That makes the page an honest warning, not marketing.
  verify: {
    slug: 'verify',
    file: 'verify',
    kind: 'default',
    priority: '0.9',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Verify Deepak Tantrik | Beware of Fake Tantriks',
    desc:
      'How to confirm you are talking to the real Deepak Tantrik, Mayong and Kamakhya. One number only: +91 9706801250. Both addresses and scam warnings.',
    // This page owns: is THIS person real, and how do I check.
    // /real-tantrik-astrologer-assam owns: how do I evaluate ANY practitioner.
    // They must not share terms or they compete for the same query.
    keywords: [
      'verify deepak tantrik',
      'is deepak tantrik real',
      'beware of fake tantrik',
      'kamakhya temple tantrik fraud',
      'mayong tantrik fake number',
      'impersonation tantrik india',
      'deepak tantrik official website',
    ],
    h1: 'Verify Deepak Tantrik: How to Spot a Fake',
    sub: 'Impersonation using his name is happening. Here is the only number, the two real addresses, and exactly what he will never ask you for.',

    lead: {
      h2: 'There is only one number',
      p: [
        'If you are reading this because you were contacted by someone claiming to be Deepak Tantrik, treat that as a warning sign. The only number for this practice is +91 9706801250. Call it yourself. Do not use a number handed to you by a stranger, a WhatsApp forward, a social media message, or a "consultant" offering to arrange an appointment.',
        'Impersonation in this field is common and it is getting worse. Fake practitioners use a real person\'s name, lift their photographs and their written descriptions, publish a convincing-looking site, and collect payments. Some of the material written about him has been copied verbatim onto other websites. Copied text is a reliable tell. If a page about Deepak Tantrik appears on a domain that is not assamtantrik.co, it is not him.',
      ],
    },

    // The three things a fake will ask for. This is the substance of the page
    // and the reason it earns links rather than reads as marketing.
    redFlags: [
      {
        h2: '1. Payment before any conversation',
        p: [
          'A genuine practitioner speaks with you first, understands the situation, and then explains what is involved and what it costs. A fraudster wants money before that happens, and manufactures urgency to get it. Nobody who has not first discussed your situation has any basis for quoting you anything. If a payment link, UPI request or QR code arrives before a conversation, stop there.',
        ],
      },
      {
        h2: '2. Guarantees, and anyone who will "remove" someone',
        p: [
          'Be suspicious of any promise of a guaranteed outcome, a fixed date by which your problem will be solved, or 100% results. Deepak Tantrik makes no such claim, and the reason is straightforward: an astrologer or tantrik cannot honestly promise control over another person or over events. Any practitioner who does is telling you what they think you want to hear.',
          'Treat an offer to harm, control, "target" or remove a specific person as an absolute disqualifier. There is no version of tantra where that is legitimate, and no genuine practitioner will propose it. A real consultation is about your own situation and what you can reasonably do about it.',
        ],
      },
      {
        h2: '3. No location, no lineage, no way to meet',
        p: [
          'This practice has two physical addresses that anyone may visit without an appointment: the office near the Kamakhya Temple at Malakhuwa, Guwahati, postal code 781010, and the Mayong Ashram in Morigaon, postal code 782411. A genuine practitioner will give you those without being asked.',
          'Anyone who cannot name a location, cannot say who initiated them or in which family they were raised, and will not take a call directly, is not operating a real practice. That includes anyone whose only channel is a messaging app.',
        ],
      },
    ],

    // Written by hand because it is a factual statement about what this
    // practice will and will not do. It is the trust signal, and it is also
    // the thing a fraudster cannot copy convincingly.
    promise: {
      h2: 'What Deepak Tantrik will and will not do',
      p: [
        'The number +91 9706801250 reaches him directly. There is no assistant, no call centre, and no agent taking a commission on any fee. The first consultation is free and carries no obligation, including the decision to do nothing at all.',
        'Fees for a specific remedy are explained in full before any work begins, and they do not change afterwards. What is discussed is confidential, and no visitor is asked to be named or photographed. The practice is located in two places, both walk-in, and both are ordinary rooms where a conversation takes place privately rather than a staged setting.',
        'What he will not do: promise a guaranteed result, ask anyone to harm another person, quote a fee he has not first discussed, ask for payment through an unverified link from a stranger, or permit anyone to act on his behalf without saying so. He also does not claim that the Kamakhya Temple administration authorises this or any other online consultation, because it does not. This practice is independent of the temple and is not an official temple service.',
        'If anyone contacts you claiming to be him on a different number, or asks for money in his name, please report that number. It is the single most useful thing you can do for anyone who searches for him later.',
      ],
    },

    deep: [
      {
        h2: 'Why this page exists',
        p: [
          'Search for a tantrik in Kamakhya or Mayong and you will find several dozen websites carrying a phone number and a name. Many are one page long. Some are impersonations. A few are legitimate competing practices with their own genuine practitioners, and they deserve your custom as much as anyone. The difficulty for an ordinary person is telling them apart without any way to check.',
          'This page is the check. It exists so that a person who lands here can confirm in thirty seconds whether the number in front of them is the right one, and so that anyone searching later finds the confirmation from the source rather than from another aggregator. <a href="/real-tantrik-astrologer-assam">The longer guide to identifying a genuine practitioner in Assam</a> covers the general principles, including the five red flags and five genuine signs, and is worth reading whether or not you came here looking for anyone in particular.',
        ],
      },
      {
        h2: 'How this site is different from the others',
        p: [
          'It publishes a permanent address at two locations rather than "available worldwide", it names a lineage that local elders in Mayong can confirm, and it states plainly on the <a href="/about">about page</a> that no genuine practitioner guarantees results. This site does not publish client testimonials that it cannot independently verify. What it does publish is the lineage, the two addresses, the direct number and the limits of the practice, because those are the things a person can actually check.',
          'None of that is a marketing position. It is simply what happens when a site is built to be accurate rather than to win a search. You can judge the rest of this site by the same standard: every page is written and checked by an automated audit, the Hindi pages are real pages rather than a translation widget, and the contact details on every single page are the same two addresses and the same one number.',
        ],
      },
    ],

    faqs: [
      {
        q: 'What is the real Deepak Tantrik contact number?',
        a: '+91 9706801250. It is the only number for this practice. Call or WhatsApp it directly. If anyone gives you a different number claiming to be him, it is not him.',
      },
      {
        q: 'Are there other sites with his name and phone number?',
        a: 'There may be older or lookalike sites, and there is at least one that has copied his written descriptions verbatim. assamtantrik.co is the official site. If his name, his number and his photographs appear on a different domain, that domain is not authorised by him.',
      },
      {
        q: 'Does the Kamakhya Temple authorise this practice?',
        a: 'No. The practice is independent of the Kamakhya Temple and is not an official temple service. The temple administration has stated publicly that many online puja and tantra websites are not authorised by them, so be sceptical of any website that implies otherwise.',
      },
      {
        q: 'Is the first consultation really free?',
        a: 'Yes, and there is no obligation afterwards. You get an honest assessment of the situation, a full explanation of cost, and a straight answer if a remedy is not appropriate.',
      },
    ],
    testimonial: null,
    related: ['real-tantrik-astrologer-assam', 'contact', 'about', 'best-tantrik-mayong'],

    hi: {
      title: 'नकली तांत्रिकों से कैसे बचें | दीपक तांत्रिक की पहचान',
      desc:
        'दीपक तांत्रिक से बात कर रहे हैं या नहीं, यह कैसे जाँचें। केवल एक नंबर: +91 9706801250। पूरा पता, समय और धोखाधड़ी की चेतावनी यहाँ।',
      keywords: [
        'दीपक तांत्रिक की पहचान',
        'नकली तांत्रिक से बचें',
        'असली तांत्रिक कांटैक्ट नंबर',
        'कामाख्या मंदिर तांत्रिक ठगी',
        'असम तांत्रिक धोखाधड़ी',
        'मायोंग तांत्रिक नकली नंबर',
      ],
      h1: 'दीपक तांत्रिक की पहचान: नकली तांत्रिक कैसे पहचानें',
      sub: 'उनके नाम से धोखाधड़ी हो रही है। यहाँ केवल असली नंबर, दोनों असली पते, और वे कभी क्या नहीं माँगेंगे, यह सब बताया गया है।',
      lead: {
        h2: 'केवल एक ही नंबर है',
        p: [
          'यदि आप यह पढ़ रहे हैं क्योंकि किसी ने दीपक तांत्रिक बनकर आपसे संपर्क किया है, तो इसे चेतावनी का संकेत मानें। इस अभ्यास के लिए केवल एक नंबर है: +91 9706801250। इसे स्वयं कॉल करें। किसी अजनबी, व्हाट्सएप फॉरवर्ड, सोशल मीडिया संदेश या "कंसल्टेंट" द्वारा दिया गया नंबर न उपयोग करें।',
          'इस क्षेत्र में प्रतिरूपण सामान्य है और बढ़ता जा रहा है। नकली चिकित्सक किसी वास्तविक व्यक्ति का नाम, उसकी तस्वीरें और लिखा गया विवरण लेकर एक आकर्षक वेबसाइट बनाते हैं और भुगतान लेते हैं। दीपक तांत्रिक के बारे में लिखा गया कुछ सामग्री शब्दशः दूसरी वेबसाइटों पर कॉपी की गई है। कॉपी किया गया टेक्स्ट एक भरोसेमंद संकेत है। यदि assamtantrik.co के अलावा किसी अन्य डोमेन पर दीपक तांत्रिक का पेज दिखे, तो वह उनका नहीं है।',
        ],
      },
      redFlags: [
        {
          h2: '1. बातचीत से पहले भुगतान',
          p: [
            'असली चिकित्सक पहले आपकी बात सुनता है, परिस्थिति समझता है, फिर बताता है कि इसमें क्या शामिल है और उसकी लागत क्या होगी। ठगी बातचीत से पहले पैसा चाहता है और जल्दबाजी बनाकर लेता है। जिसने आपकी परिस्थिति पर पहले चर्चा नहीं की है, उसके पास शुल्क बताने का कोई आधार नहीं है। यदि बातचीत से पहले कोई भुगतान लिंक, UPI अनुरोध या QR कोड आए, तो वहीं रुक जाएं।',
          ],
        },
        {
          h2: '2. गारंटी, और जो किसी को "हटा" दे',
          p: [
            'पूर्ण गारंटी, किसी निश्चित तिथि तक समस्या हल होने का वादा, या 100% परिणाम वाले दावों पर सावधान रहें। दीपक तांत्रिक ऐसा कोई दावा नहीं करते, और कारण सीधा है: कोई ज्योतिषी या तांत्रिक ईमानदार रूप से किसी दूसरे व्यक्ति या घटनाओं पर नियंत्रण का वादा नहीं कर सकता। ऐसा वादा करने वाला आपको वही बता रहा है जो सुनना चाहता है।',
            'किसी विशेष व्यक्ति को नुकसान पहुँचाने, नियंत्रित करने, "टारगेट" करने या हटाने की पेशकश को पूर्ण तरीके से अयोग्य मानें। तंत्र का कोई भी वैध रूप यह नहीं है, और कोई असली चिकित्सक ऐसा प्रस्ताव नहीं करेगा। असली परामर्श आपकी अपनी परिस्थिति के बारे में होता है।',
          ],
        },
        {
          h2: '3. कोई स्थान नहीं, कोई वंश नहीं, मिलने का कोई तरीका नहीं',
          p: [
            'इस अभ्यास के दो भौतिक पते हैं जहां बिना किसी अपॉइंटमेंट के कोई भी जा सकता है: गुवाहाटी के मलाखुवा में कामाख्या मंदिर के पास का कार्यालय, पिन कोड 781010, और मोरिगांव का मायोंग आश्रम, पिन कोड 782411। असली चिकित्सक ये पते पूछे बिना बता देगा।',
            'जो न स्थान बता सके, न यह बता सके कि दीक्षा किससे मिली या किस परिवार में पले, और सीधे बात न करे, वह वास्तविक अभ्यास नहीं चला रहा। इसमें वह भी शामिल है जिसका एकमात्र माध्यम कोई मैसेजिंग ऐप हो।',
          ],
        },
      ],
      promise: {
        h2: 'दीपक तांत्रिक क्या करेंगे और क्या नहीं',
        p: [
          '+91 9706801250 नंबर सीधे उन तक पहुँचाता है। कोई सहायक नहीं, कोई कॉल सेंटर नहीं, और कोई एजेंट नहीं जो किसी शुल्क पर कमीशन लेता हो। पहली बातचीत निःशुल्क है और कोई बाध्यता नहीं है, इसमें कुछ न करने का निर्णय शामिल है।',
          'किसी विशेष उपाय की शुल्क कार्य शुरू होने से पूरी तरह बता दी जाती है और बाद में नहीं बदलती। चर्चा किया गया सब गोपनीय रहता है, और किसी मेहमान का नाम लेने या फोटो लेने के लिए कहा नहीं जाता। अभ्यास दो स्थानों पर है, दोनों में सीधे जा सकते हैं, और दोनों साधारण कमरे हैं जहां निजी तौर पर बात होती है, कोई मंचबद्ध व्यवस्था नहीं।',
          'वे यह नहीं करेंगे: परिणाम की गारंटी देना, किसी को नुकसान पहुँचाने को कहना, बिना चर्चा किए शुल्क बताना, किसी अजनबी के असत्यापित लिंक से भुगतान माँगना, या किसी को अपनी ओर से बिना बताए काम करने देना। वे यह भी नहीं कहते कि कामाख्या मंदिर प्रशासन इस अभ्यास या किसी अन्य ऑनलाइन परामर्श को प्राधिकृत करता है, क्योंकि वह नहीं करता। यह अभ्यास मंदिर से स्वतंत्र है और मंदिर की आधिकारिक सेवा नहीं है।',
          'यदि कोई दूसरे नंबर से उनका बहाना बनकर आपसे संपर्क करे, या उनके नाम से पैसे माँगे, तो कृपया उस नंबर की शिकायत करें। यह वह सबसे उपयोगी काम है जो आप बाद में उनकी खोज करने वाले किसी व्यक्ति के लिए कर सकते हैं।',
        ],
      },
      deep: [
        {
          h2: 'यह पृष्ठ क्यों है',
          p: [
            'कामाख्या या मायोंग में तांत्रिक खोजें और आपको कई दर्जन वेबसाइट मिलेंगे जिन पर एक फोन नंबर और नाम लिखा है। बहुत से केवल एक पन्ने के हैं। कुछ प्रतिरूपण हैं। कुछ वैध प्रतिस्पर्धी अभ्यास हैं जिनके अपने सच्चे चिकित्सक हैं, और वे भी उतने ही हकदार हैं। एक सामान्य व्यक्ति के लिए कठिनाई यह है कि बिना किसी जाँच के उन्हें अलग करना संभव नहीं है।',
            'यह पृष्ठ वही जाँच है। यह इसलिए मौजूद है कि कोई व्यक्ति तीस सेकंड में पुष्टि कर सके कि सामने का नंबर सही है, और ताकि बाद में खोजने वाले को यह पुष्टि किसी एग्रीगेटर से नहीं, सीधे स्रोत से मिले। <a href="/hi/real-tantrik-astrologer-assam">असम में असली चिकित्सक की पहचान का लंबा गाइड</a> सामान्य सिद्धांतों को कवर करता है, और उसे पढ़ना चाहिए चाहे आप किसी विशेष व्यक्ति की तलाश में आए हों या नहीं।',
          ],
        },
        {
          h2: 'यह साइट दूसरों से कैसे अलग है',
          p: [
            'यह "दुनिया भर में उपलब्ध" के बजाय दो स्थानों का स्थायी पता प्रकाशित करता है, एक ऐसी वंश बताता है जिसकी पुष्टि मायोंग के स्थानीय बुज़ुर्ग कर सकते हैं, और <a href="/hi/about">परिचय पृष्ठ</a> पर साफ़ लिखता है कि कोई असली चिकित्सक परिणाम की गारंटी नहीं देता। यह साइट ऐसी ग्राहक कहानियां प्रकाशित नहीं करती जिन्हें स्वतंत्र रूप से सत्यापित नहीं किया जा सकता।',
            'उनमें से कोई भी बात एक मार्केटिंग स्थिति नहीं है। यह बस तब होता है जब कोई साइट सही होने के लिए बनाई जाती है, न कि किसी सर्च को जीतने के लिए। आप इस साइट का बाकी हिस्सा भी उसी मानदंड से आंक सकते हैं: हर पृष्ठ स्वचालित ऑडिट से गुजरता है, हिंदी पृष्ठ वास्तविक पृष्ठ हैं न कि अनुवाद विजेट, और हर एक पृष्ठ पर संपर्क विवरण एक ही दो पते और एक ही नंबर हैं।',
          ],
        },
      ],
      faqs: [
        {
          q: 'दीपक तांत्रिक का असली कांटैक्ट नंबर क्या है?',
          a: '+91 9706801250। यह इस अभ्यास के लिए केवल नंबर है। इसे सीधे कॉल या व्हाट्सएप करें। यदि कोई दूसरा नंबर बताकर उनका बहाना बनाए, तो वह उनका नंबर नहीं है।',
        },
        {
          q: 'क्या उनके नाम और फोन नंबर वाली अन्य साइटें हैं?',
          a: 'पुरानी या मिलती-जुलती साइटें हो सकती हैं, और उनके लिखित विवरण तो शब्दशः कॉपी किए गए कम से कम एक साइट मौजूद है। assamtantrik.co आधिकारिक साइट है। यदि उनका नाम, नंबर और तस्वीरें किसी अन्य डोमेन पर दिखें, तो वह डोमेन उनके द्वारा अधिकृत नहीं है।',
        },
        {
          q: 'क्या कामाख्या मंदिर इस अभ्यास को प्राधिकृत करता है?',
          a: 'नहीं। अभ्यास कामाख्या मंदिर से स्वतंत्र है और मंदिर की आधिकारिक सेवा नहीं है। मंदिर प्रशासन ने सार्वजनिक रूप से कहा है कि कई ऑनलाइन पूजा और तंत्र वेबसाइट उनके द्वारा अधिकृत नहीं हैं, इसलिए ऐसी किसी भी वेबसाइट पर संदेह करें जो इसका इशारा करे।',
        },
        {
          q: 'क्या पहली बातचीत वाकई निःशुल्क है?',
          a: 'हां, और उसके बाद कोई बाध्यता नहीं है। आपको स्थिति का ईमानदार आकलन, लागत का पूर्ण विवरण, और यदि उपाय उपयुक्त नहीं हो तो सीधा उत्तर मिलेगा।',
        },
      ],
      testimonial: null,
      related: ['real-tantrik-astrologer-assam', 'contact', 'about', 'best-tantrik-mayong'],
    },
  },
};

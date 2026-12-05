// content/services-extended.js
// Four service lines the site already sells in its own copy but had no page
// for. Adding these is filling a gap, not inventing a service:
//
//   business / career   -> named in the homepage testimonials and in the
//                          "Services Performed at Kamakhya Temple" list
//   childlessness       -> same list: "childlessness resolution rituals"
//   evil eye            -> named repeatedly in the FAQ and footer
//   kundli              -> every page already says the kundli is read in the
//                          first consultation
//
// Each carries a real Hindi translation, because the Hindi service cluster is
// the one part of the market no competitor has.

const SERVICES_EXT = [
  // =====================================================================
  {
    slug: 'business-problem-solution',
    file: 'business-problem-solution',
    icon: 'briefcase',
    priority: '0.9',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Business Problem Solution Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Business problem solution by Deepak Tantrik at Kamakhya & Mayong. Vastu correction, muhurat selection, mantra guidance. Free consult. Call +91 9706801250.',
    keywords: [
      'business problem solution tantrik',
      'business failure tantrik kamakhya',
      'vastu correction guwahati',
      'muhurat for business',
      'business growth tantra',
      'financial problem tantrik assam',
      'kamakhya tantrik contact number',
      'business vastu remedies',
      'muhurat selection for business',
    ],
    h1: 'Business Problem Solution at Kamakhya Temple & Mayong Ashram',
    sub: 'Vastu correction, auspicious muhurat selection, and targeted mantra remedies for business that has stalled — assessed from your chart, not a generic prescription.',
    h2: 'When a Business Stalls, Something Usually Changed — Find What',
    intro: [
      'A business that was working and then stopped is the pattern that brings most people to a tantrik. Revenue falls, key staff leave, a supplier relationship breaks, a partner withdraws, premises that used to work stop working. Each of these has an ordinary explanation — and the ordinary explanations are usually correct.',
      'What a genuine consultation adds is **timing and direction**. Deepak Tantrik looks at what changed and when, reads the kundli of the person running the business for the periods of stress in the chart, and considers whether the premises, the direction of movement, or the timing of a decision is working against the venture. Where a remedy is appropriate it is specific: a muhurat for a launch, a Vastu correction in the building, a mantra practice, or — honestly — a change in the decision itself.',
      'He will also tell you when **not** to do a remedy. If the honest answer is that a contract needs renegotiating, a partner needs replacing, or the accounts need an auditor, that is what you will hear. A ritual performed over an unresolved commercial problem only delays the real fix and costs you the fee.',
    ],
    image: '/images/portrait.jpg',
    imageAlt: 'Deepak Tantrik consulting on business Vastu and muhurat at Kamakhya Temple office, Guwahati',
    deep: [
      {
        h2: 'What the Consultation Actually Covers',
        p: [
          'The first conversation establishes the shape of the problem: which part of the business is failing, over what period, what has already been tried, and what the person is hoping to change. Only then is the kundli read — because the chart is read **against a specific question**. A generic horoscope reading is of no use to anyone, and a practitioner who offers one is selling a report, not an assessment.',
          'From there the work is usually one or more of four things:',
          '<strong>1. Muhurat Selection</strong> — Choosing a date and time for a registration, launch, move, loan discussion, or product launch where the chart and the panchang are favourable. This is a scheduling decision, not a ritual.',
          '<strong>2. Vastu Correction</strong> — Assessing the actual premises: direction of the main door, position of the cash locker/accounting point, kitchen, seating of the owner. Fixing what can be fixed cheaply (rearrangement, placement, colour). Physical structural work is only recommended where necessary.',
          '<strong>3. Mantra Practice</strong> — A daily practice the proprietor performs themselves. Only useful if it is one they will actually do. No complex rituals handed to assistants.',
          '<strong>4. Change of Approach</strong> — Sometimes the recommendation is strategic, not spiritual: renegotiate the contract, replace the partner, change the supplier, hire the auditor.',
        ],
      },
      {
        h2: 'Signs People Bring This In For',
        p: [
          '• Revenue that fell sharply and has not recovered despite changed effort',
          '• A business that was profitable and stopped being profitable at a specific point — usually after a move, a change of partner, a change of name, or a change of premises',
          '• Persistent cash flow problems where the accounts look mathematically correct',
          '• Difficulty in finalising deals that are otherwise agreed',
          '• Staff turnover that keeps rising without clear HR cause',
          '• A venture where the owner works constantly and the return does not follow',
          '',
          '<strong>Two cautions stated plainly:</strong> First, a business problem is rarely only a spiritual one. If there is a cash flow or accounting fault, that has to be fixed by a competent accountant, not by a ritual. Second, nothing in this line of work substitutes for professional advice on tax, company law, or financial planning. Deepak Tantrik works within the tantra and Jyotish tradition and says so rather than implying otherwise.',
        ],
      },
      {
        h2: 'What This Cannot Do',
        p: [
          'No practitioner can make a loss-making business profitable through ritual. What can sometimes be identified and corrected are the **specific obstacles**: a badly placed entrance, a decision made in a hostile period, a partnership that was never sound, a name or direction generating friction in practice, or a proprietor whose own timing is persistently against the venture.',
          'If the assessment is that the business is structurally unsound, that is what you will be told — and the fee for the consultation is the only charge. Deepak Tantrik does not take a percentage of turnover, does not require ongoing monthly payments, and does not sell bundles of remedies. The consultation is free; the remedy, if there is one worth doing, is quoted as a fixed amount before it is performed.',
        ],
      },
      {
        h2: 'Why Location Matters: Kamakhya vs Mayong for Business Remedies',
        p: [
          '<strong>Kamakhya Temple (Malakhuwa, Guwahati):</strong> Muhurat selection for launches/registrations, Vastu correction tied to Shakti Peetha authority, remedies for sudden downturns where timing is the key factor.',
          '<strong>Mayong Ashram (Morigaon):</strong> Generational business karma, family lineage obstacles, long-term mantra sadhana for proprietor, remedies where the seven-generation lineage authority is required.',
          'The choice is made during the consultation based on what the chart and the situation indicate — not by default.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a tantrik actually fix a failing business?',
        a: 'Not in the sense of making an unsound business sound. What can be identified and corrected are specific obstacles: unfavourable premises, a decision taken in a hostile period, a partnership that was never viable, or a launch date badly chosen. If the assessment is that the business is structurally unsound, you will be told that instead of being sold a remedy.',
      },
      {
        q: 'What is muhurat and do I need it?',
        a: 'Muhurats are auspicious dates and times. Selecting one for a registration, launch, move, or major decision is a scheduling decision based on your chart and the panchang, not a ritual. It is often the least expensive and most practical part of the whole consultation.',
      },
      {
        q: 'Is Vastu correction expensive?',
        a: 'It depends entirely on the building. Many corrections are planning, placement, or a change of use and cost nothing but attention. Some require physical work. You are told what is needed and what it costs before anything is arranged, and no work is started without your agreement.',
      },
      {
        q: 'Do you take a percentage of my business?',
        a: 'No. There is no percentage, no commission, no ongoing monthly arrangement, and no bundle. The first consultation is free and any remedy is quoted as a fixed amount before it is performed.',
      },
      {
        q: 'Can this help with a startup that hasn\'t launched yet?',
        a: 'Yes. Muhurat selection for incorporation, launch, first funding round, or key hires is a common and practical use. The chart of the founder is read against the venture\'s intended timeline.',
      },
      {
        q: 'What if my business partner is the problem?',
        a: 'Both charts are read. If the partnership itself is the obstacle, the reading will show it. The remedy may be a difficult conversation, a legal restructuring, or — where appropriate — a targeted remedy for the specific obstruction.',
      },
    ],
    testimonial: null,
    related: ['vashikaran-specialist-mayong', 'tantrik-baba-guwahati', 'contact', 'kundli-consultation', 'mayong-to-kamakhya-distance'],

    hi: {
      title: 'व्यापार समस्या समाधान कामाख्या और मायोंग | दीपक तांत्रिक',
      desc:
        'कामाख्या और मायोंग में दीपक तांत्रिक द्वारा व्यापार समस्या का समाधान। वास्तु सुधार, मुहूर्त चयन, मंत्र मार्गदर्शन। निःशुल्क परामर्श। +91 9706801250।',
      keywords: [
        'व्यापार समस्या समाधान तांत्रिक',
        'व्यापार में असफलता तांत्रिक कामाख्या',
        'वास्तु सुधार गुवाहाटी',
        'व्यापार के लिए मुहूर्त',
        'व्यापार वृद्धि तंत्र',
        'वित्तीय समस्या तांत्रिक असम',
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'व्यापार वास्तु उपाय',
        'व्यापार के लिए मुहूर्त चयन',
      ],
      h1: 'कामाख्या मंदिर और मायोंग आश्रम में व्यापार समस्या का समाधान',
      sub: 'आपकी कुंडली से आकलित — वास्तु सुधार, शुभ मुहूर्त चयन, और लक्षित मंत्र उपाय, रुके हुए व्यापार के लिए।',
      h2: 'जब व्यापार रुक जाता है, तो कुछ बदला होता है — पता लगाएं क्या',
      intro: [
        'जो व्यापार चल रहा था और फिर रुक गया, यही वह पैटर्न है जो अधिकांश लोगों को तांत्रिक के पास लाता है। आमदनी गिरती है, प्रमुख कर्मचारी चले जाते हैं, एक आपूर्तिकर्ता का रिश्ता टूटता है, एक साथी पीछे हट जाता है, जो परिसर पहले काम करते थे वे काम करना बंद कर देते हैं। इनमें से प्रत्येक का एक सामान्य स्पष्टीकरण होता है — और सामान्य स्पष्टीकरण आमतौर पर सही होते हैं।',
        'एक वास्तविक परामर्श जो जोड़ता है वह है **समय और दिशा**। दीपक तांत्रिक देखते हैं कि क्या और कब बदला, व्यापार चलाने वाले की कुंडली में तनाव की अवधि पढ़ते हैं, और यह विचार करते हैं कि क्या परिसर, आवागमन की दिशा, या निर्णय का समय उद्यम के विरुद्ध काम कर रहा है। जहां उपाय उपयुक्त हो, वह विशिष्ट होता है: लॉन्च के लिए मुहूर्त, भवन में वास्तु सुधार, मंत्र अभ्यास, या — ईमानदारी से — निर्णय में ही बदलाव।',
        'वे आपको यह भी बताएंगे कि **कब नहीं** करना है उपाय। यदि ईमानदार उत्तर यह है कि अनुबंध को पुनः वार्ता करने की आवश्यकता है, एक साथी को बदलने की, या खातों को एक ऑडिटर की, तो वही सुनाई देगा। अनसुलझे व्यावसायिक समस्या पर अनुष्ठान केवल वास्तविक समाधान में देरी करता है और शुल्क लेता है।',
      ],
      image: '/images/portrait.jpg',
      imageAlt: 'कामाख्या मंदिर कार्यालय, गुवाहाटी में व्यापार वास्तु और मुहूर्त पर परामर्श करते दीपक तांत्रिक',
      deep: [
        {
          h2: 'परामर्श में वास्तव में क्या शामिल होता है',
          p: [
            'पहली बातचीत समस्या का आकार तय करती है: व्यापार का कौन सा हिस्सा विफल है, कितने समय से, पहले क्या आजमाया गया, और व्यक्ति क्या बदलना चाहता है। तभी कुंडली पढ़ी जाती है — क्योंकि चार्ट **एक विशिष्ट प्रश्न के संदर्भ में** पढ़ा जाता है। सामान्य जन्मपत्री रीडिंग किसी के काम नहीं आती, और जो चिकित्सक ऐसा देता है वह रिपोर्ट बेच रहा है, आकलन नहीं।',
            'इसके बाद काम आमतौर पर इन चार में से एक या अधिक होता है:',
            '<strong>1. मुहूर्त चयन</strong> — पंजीकरण, लॉन्च, स्थानांतरण, ऋण वार्ता, या उत्पाद लॉन्च के लिए वह दिन-समय चुनना जहां चार्ट और पंचांग अनुकूल हों। यह निर्धारण का निर्णय है, अनुष्ठान नहीं।',
            '<strong>2. वास्तु सुधार</strong> — वास्तविक परिसर का आकलन: मुख्य द्वार की दिशा, तिजोरी/लेखा स्थान की स्थिति, रसोई, मालिक का बैठना। जो सस्ते में ठीक हो सकता है उसे ठीक करना (पुनर्व्यवस्था, स्थान, रंग)। भौतिक संरचनात्मक कार्य केवल जहां आवश्यक हो वहां अनुशंसित।',
            '<strong>3. मंत्र साधना</strong> — एक दैनिक अभ्यास जो मालिक स्वयं करते हैं। केवल तभी उपयोगी जब वह वास्तव में की जाए। सहायकों को सौंपने के लिए जटिल अनुष्ठान नहीं।',
            '<strong>4. दृष्टिकोण बदलना</strong> — कभी-कभी सिफारिश रणनीतिक होती है, आध्यात्मिक नहीं: अनुबंध पुनः वार्ता करें, साथी बदलें, आपूर्तिकर्ता बदलें, ऑडिटर रखें।',
          ],
        },
        {
          h2: 'लोग किन संकेतों के लिए आते हैं',
          p: [
            '• बदली कोशिश के बावजूद नहीं सुधरी तेजी से गिरी आमदनी',
            '• वह व्यापार जो लाभदायक था और किसी विशेष बिंदु पर लाभदायक नहीं रहा — आमतौर पर स्थान बदलने, साथी बदलने, नाम बदलने, या परिसर बदलने के बाद',
            '• लगातार नकदी प्रवाह समस्याएं जहां हिसाब गणितीय रूप से सही दिखते हैं',
            '• अन्यथा तय सौदों को अंतिम रूप देने में कठिनाई',
            '• स्पष्ट HR कारण के बिना लगातार बढ़ता कर्मचारी परिवर्तन',
            '• ऐसा उद्यम जहां मालिक लगातार काम करता है पर प्रतिफल नहीं आता',
            '',
            '<strong>दो स्पष्ट चेतावनियां:</strong> पहली, व्यापार समस्या शायद ही केवल आध्यात्मिक हो। यदि नकदी प्रवाह या हिसाब में गड़बड़ी है, तो वह योग्य लेखाकार से ठीक होनी चाहिए, अनुष्ठान से नहीं। दूसरी, इस कार्य का कुछ भी कर, कंपनी कानून, या वित्तीय योजना पर पेशेवर सलाह का विकल्प नहीं है। दीपक तांत्रिक तंत्र और ज्योतिष परंपरा में काम करते हैं और यह बात स्पष्ट कहते हैं।',
          ],
        },
        {
          h2: 'यह क्या नहीं कर सकता',
          p: [
            'कोई चिकित्सक केवल अनुष्ठान से घाटे वाले व्यापार को लाभदायक नहीं बना सकता। जो **विशिष्ट बाधाएं** पहचानी और ठीक की जा सकती हैं: बुरी तरह रखा गया प्रवेश द्वार, शत्रुतापूर्ण अवधि में लिया गया निर्णय, कभी ठोस न रही साझेदारी, अभ्यास में घर्षण पैदा करता नाम या दिशा, या ऐसा मालिक जिसका अपना समय लगातार उद्यम के विरुद्ध है।',
            'यदि आकलन यह है कि व्यापार संरचनात्मक रूप से अस्वस्थ है, तो यही बताया जाएगा — और परामर्श की शुल्क एकमात्र चार्ज है। दीपक तांत्रिक आय का प्रतिशत नहीं लेते, मासिक भुगतान नहीं मांगते, और उपायों के बंडल नहीं बेचते। परामर्श निःशुल्क है; उपाय, यदि करने योग्य हो, तो निश्चित राशि पहले बताई जाती है।',
          ],
        },
        {
          h2: 'क्यों स्थान मायने रखता है: व्यापार उपाय के लिए कामाख्या बनाम मायोंग',
          p: [
            '<strong>कामाख्या मंदिर (मलाखुवा, गुवाहाटी):</strong> लॉन्च/पंजीकरण के लिए मुहूर्त चयन, शक्तिपीठ अधिकार से जुड़ा वास्तु सुधार, उपाय जहां समय मुख्य कारक हो।',
            '<strong>मायोंग आश्रम (मोरीगांव):</strong> पीढ़ीगत व्यापार कर्म, पारिवारिक वंश बाधाएं, मालिक के लिए दीर्घकालिक मंत्र साधना, उपाय जहां सात-पीढ़ी वंश अधिकार आवश्यक हो।',
            'चुनाव परामर्श के दौरान किया जाता है, जो चार्ट और स्थिति संकेत देते हैं उसके आधार पर — डिफ़ॉल्ट रूप से नहीं।',
          ],
        },
      ],
      faqs: [
        {
          q: 'क्या तांत्रिक वाकई विफल व्यापार ठीक कर सकता है?',
          a: 'इस अर्थ में नहीं कि संरचनात्मक रूप से असफल व्यापार को सफल बना दिया जाए। जो बाधाएं पहचानी और ठीक की जा सकती हैं वे विशिष्ट हैं: अनुकूल नहीं जगह, प्रतिकूल अवधि में निर्णय, कभी जीवित न रही साझेदारी, या बुरे समय में चुना गया शुभारंभ। यदि आकलन यह कहे कि व्यापार संरचनात्मक रूप से अस्वस्थ है, तो यही बताया जाएगा।',
        },
        {
          q: 'मुहूर्त क्या है और क्या मुझे इसकी आवश्यकता है?',
          a: 'मुहूर्त शुभ दिन और समय हैं। पंजीकरण, लॉन्च, स्थानांतरण, या बड़े निर्णय के लिए एक चुनना आपकी कुंडली और पंचांग के आधार पर निर्धारण का निर्णय है, अनुष्ठान नहीं। यह अक्सर पूरे परामर्श का सबसे कम खर्चीला और सबसे व्यावहारिक हिस्सा होता है।',
        },
        {
          q: 'क्या वास्तु सुधार महंगा है?',
          a: 'यह पूरी तरह भवन पर निर्भर है। कई सुधार केवल योजना, स्थान, या उपयोग बदलना है और उनकी कीमत केवल ध्यान है। कुछ में भौतिक काम चाहिए। आवश्यकता और लागत कुछ भी व्यवस्था करने से पहले बताई जाती है, और आपकी सहमति के बिना काम शुरू नहीं होता।',
        },
        {
          q: 'क्या आप मेरे व्यापार का प्रतिशत लेते हैं?',
          a: 'नहीं। कोई प्रतिशत नहीं, कोई कमीशन नहीं, कोई मासिक व्यवस्था नहीं, और कोई बंडल नहीं। पहला परामर्श निःशुल्क है और कोई उपाय निश्चित राशि पहले बताकर किया जाता है।',
        },
        {
          q: 'क्या यह उस स्टार्टअप की मदद कर सकता है जो अभी लॉन्च नहीं हुआ?',
          a: 'हां। निगमन, लॉन्च, पहली फंडिंग राउंड, या प्रमुख नियुक्तियों के लिए मुहूर्त चयन एक आम और व्यावहारिक उपयोग है। संस्थापक का चार्ट उद्यम की इच्छित समयरेखा के सामने पढ़ा जाता है।',
        },
        {
          q: 'क्या होगा यदि मेरा व्यापार साझेदार ही समस्या है?',
          a: 'दोनों चार्ट पढ़े जाते हैं। यदि साझेदारी स्वयं बाधा है, तो पठन यह दिखाएगा। उपाय एक कठिन बातचीत, एक कानूनी पुनर्गठन, या — जहां उपयुक्त हो — विशिष्ट बाधा के लिए लक्षित उपाय हो सकता है।',
        },
      ],
      testimonial: null,
    },
  },

  // =====================================================================
  {
    slug: 'childless-problem-solution',
    file: 'childless-problem-solution',
    icon: 'heart',
    priority: '0.85',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Childless Problem Solution Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Childless problem solution by Vedic astrology, nakshatra dosha, Kamakhya santan puja. Both charts read. Free consult. +91 9706801250.',
    keywords: [
      'childless problem solution',
      'santaan dosh remedy',
      'nakshatra dosh correction',
      'kamakhya santan puja',
      'best tantrik in kamakhya',
      'mayong assam tantrik',
      'kamakhya tantrik contact number',
      'santan prapti upay',
      'nakshatra dosha nivaran',
      'childlessness astrology remedy',
    ],
    h1: 'Childless Problem Solution at Kamakhya Temple & Mayong Ashram',
    sub: 'Nakshatra dosha, planetary periods, and Kamakhya santan puja — assessed from both partners\' charts with medical honesty.',
    h2: 'Two Charts, One Question — Why Both Must Be Read Together',
    intro: [
      'The most common reason a couple seeks astrological help about children is not a single defect in one chart but a **mismatch between two**. One partner may carry a dosha that is neutral in their own chart and active in the other\'s; one may be in a period that suppresses fertility while the other is not; conception may repeatedly coincide with a particular transit or a month that has historically produced difficulty for the family.',
      'That is why **both charts are read together, not one**. Deepak Tantrik reads the lagna, navamsa, seventh house, and fifth house of each partner, checks the periods either is currently running, and identifies whether there is a dosha that is traditionally treated, a period that is merely difficult, or a combination where a timing adjustment alone resolves most of the difficulty.',
      'It is worth being straightforward about what can and cannot be done. Where a dosha is present and traditionally remediable, the remedy is well defined and he will tell you what it involves. Where a medical factor is present, **no remedy substitutes for a doctor**, and he will say so plainly rather than take the fee.',
    ],
    image: '/images/religious.jpg',
    imageAlt: 'Kamakhya Temple ritual lamps during santan puja for couples seeking a child, Guwahati, Assam',
    deep: [
      {
        h2: 'What Is Actually Assessed — Four Charts, Not Two',
        p: [
          '<strong>Four charts matter here:</strong> the birth charts of both partners, and the chart of the mother for the fifth house and the periods of conception.',
          '<strong>Specific factors examined:</strong>',
          '• Fifth house of the lagna, fifth lord\'s placement and strength',
          '• Condition of the navamsa (D-9) for both partners',
          '• Current mahadasha and antardasha of both partners',
          '• Jupiter\'s transit — which has a traditional and well-documented relationship to conception',
          '• Saturn\'s aspect on the fifth house (often overlooked but critical)',
          '• Rahu/Ketu axis affecting the fifth house or its lord',
          '',
          '<strong>Nakshatra dosha</strong> is checked specifically because it is the most commonly cited reason and the most frequently overstated. It is a real consideration in traditional practice, but it is a **description of a birth-chart feature, not a verdict**: many people with a flagged dosha conceive without difficulty, and some without it do not. The assessment is whether it is present, whether it is active, and whether it is actually relevant to the case — rather than assuming it decides the outcome.',
        ],
      },
      {
        h2: 'What a Remedy Here Involves — And What It Costs',
        p: [
          '<strong>Where a dosha is active:</strong> The classical remedy is a specific mantra with a count, a timing, and a period during which it is done, sometimes combined with a ritual at Kamakhya (santan puja). This is a well-defined practice and it is described to you fully before it starts.',
          '<strong>Where the difficulty is principally one of timing:</strong> The recommendation may be simpler and cheaper than you expect — identifying periods in the next 18–24 months that are more favourable, so that a planned conception falls in one of them rather than being left to chance.',
          '<strong>Where the chart is not the obstacle:</strong> He will say that too. The two most common genuine causes of difficulty are simply not being tested early enough for the relevant medical investigation, and medical factors that need a doctor. A practitioner who never concludes that a case requires medical investigation is not assessing — he is selling.',
        ],
      },
      {
        h2: 'The Consultation — What to Bring, What to Expect',
        p: [
          'Bring both birth details, accurate to the minute if known, and any previous charts or medical reports. The consultation is free, and it is genuinely a consultation: you will be told what the charts indicate, what a remedy would involve, what it costs, and what the honest limitations are.',
          'There is no urgency, no limited window, and no claim that a delay will make a difference. It is also worth saying plainly that **no practitioner can influence another person**, and any site offering to do so for a fee is not offering a remedy. The most valuable thing a consultation can produce is an honest answer either way — including the answer that you need a doctor rather than a priest.',
        ],
      },
      {
        h2: 'Kamakhya vs Mayong for Santan Remedies',
        p: [
          '<strong>Kamakhya Temple:</strong> Santan puja at the Shakti Peetha (yoni worship = creative power), Jupiter transit remedies, remedies tied to the goddess\'s creative energy.',
          '<strong>Mayong Ashram:</strong> Generational lineage remedies for santaan dosha, nakshatra dosha mantra sadhana from palm-leaf tradition, long-term mantra practice for the couple.',
          'The choice is made during the consultation based on the specific dosha and chart configuration.',
        ],
      },
      {
        h2: 'Medical Honesty — The Line We Will Not Cross',
        p: [
          '• We do not claim to "cure" infertility — that is a medical diagnosis',
          '• We do not replace IVF, IUI, hormonal treatment, or surgical correction',
          '• We do not guarantee a child — no honest practitioner can',
          '• We DO identify astrological obstacles, favourable windows, and traditional remedies',
          '• We DO say "see a doctor first" when the charts indicate medical factors',
          '• The first consultation is free — use it to get an honest second opinion',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can nakshatra dosha be corrected?',
        a: 'It is a feature of the birth chart, so it cannot be removed. What traditional practice addresses is its effect, through a specific mantra and ritual, and many couples with a flagged dosha conceive without difficulty. The assessment is whether it is present, active, and actually relevant — not an assumption.',
      },
      {
        q: 'Do you need both partners\' birth details?',
        a: 'Yes. The dosha may be in either chart and may only be active in combination, so reading one partner alone gives an incomplete and potentially misleading answer. Accurate minute-level birth times are best if you have them.',
      },
      {
        q: 'Is this a substitute for medical advice?',
        a: 'No, and it is important to be clear. Where there is a medical factor, a doctor is the right first step. No astrologer can diagnose, and any practitioner who claims to replace medical investigation for fertility is doing harm. Where the charts indicate nothing, you will be told that.',
      },
      {
        q: 'How much does this cost?',
        a: 'The first consultation is free and includes reading both charts and an honest assessment. If a remedy is appropriate, it is quoted as a fixed amount before anything is performed. There is no monthly arrangement and no package.',
      },
      {
        q: 'What is Kamakhya santan puja?',
        a: 'A ritual at the Kamakhya Temple (Shakti Peetha) invoking the goddess\'s creative power (yoni = source of creation) for couples seeking a child. Performed at specific muhurats. Not a guarantee — a traditional remedial practice.',
      },
      {
        q: 'Can this help if we\'ve had failed IVF cycles?',
        a: 'The astrological assessment is independent of medical history. It may identify favourable windows for a next attempt or highlight timing factors. But it does not replace medical treatment. Many couples use both — medical for the body, astrological for the timing.',
      },
    ],
    testimonial: null,
    related: ['kundli-consultation', 'husband-wife-dispute-mayong', 'black-magic-removal-kamakhya', 'contact', 'mayong-to-kamakhya-distance'],

    hi: {
      title: 'कामाख्या और मायोंग में संतान दोष का समाधान | दीपक तांत्रिक',
      desc:
        'वैदिक ज्योतिष, नक्षत्र दोष, कामाख्या संतान पूजा द्वारा संतान समाधान। कुंडलियां पढ़ी जाती हैं। दीपक तांत्रिक, मायोंग, गुवाहाटी। निःशुल्क परामर्श +91 9706801250',
      keywords: [
        'संतान दोष निवारण',
        'नक्षत्र दोष सुधार',
        'संतान न होने का उपाय',
        'कामाख्या संतान पूजा',
        'कामाख्या में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग असम तांत्रिक',
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'संतान प्राप्ति उपाय',
        'नक्षत्र दोष निवारण',
        'निःसंतानता ज्योतिष उपाय',
      ],
      h1: 'कामाख्या मंदिर और मायोंग आश्रम में संतान दोष का समाधान',
      sub: 'नक्षत्र दोष, ग्रह अवधि, और कामाख्या संतान पूजा — दोनों साथियों की कुंडलियों से आकलन, चिकित्सकीय ईमानदारी के साथ।',
      h2: 'दो कुंडलियां, एक प्रश्न — क्यों दोनों को साथ पढ़ना चाहिए',
      intro: [
        'दंपति के संतान के बारे में ज्योतिषीय मदद लेने का सबसे आम कारण एक कुंडली में एक दोष नहीं बल्कि **दो के बीच बेमेल** होता है। एक साथी ऐसा दोष रख सकता है जो उनकी अपनी कुंडली में निष्क्रिय और दूसरे में सक्रिय हो; एक ऐसी अवधि में हो सकता है जो प्रजनन क्षमता को दबाती है जबकि दूसरा नहीं; गर्भधारण बार-बार किसी विशेष गोचर या ऐसे महीने के साथ मेल खा सकता है जो परिवार के लिए ऐतिहासिक रूप से कठिन रहा है।',
        'इसीलिए **दोनों कुंडलियां साथ पढ़ी जाती हैं, केवल एक नहीं**। दीपक तांत्रिक दोनों साथियों की लग्न, नवांश, सप्तम भाव, और पंचम भाव पढ़ते हैं, जांचते हैं कि कोई कौन सी अवधि चल रही है, और पहचानते हैं कि पारंपरिक रूप से उपचार योग्य दोष है, केवल कठिन अवधि है, या ऐसा संयोजन जिसमें केवल समय समायोजन से अधिकांश कठिनाई हल हो जाती है।',
        'क्या किया जा सकता है और क्या नहीं, इस बारे में सीधे बोलना उचित है। जहां दोष मौजूद है और पारंपरिक रूप से उपचार योग्य है, उपाय स्पष्ट रूप से तय होता है और वे आपको बताएंगे कि उसमें क्या शामिल है। जहां कोई चिकित्सकीय कारण है, **कोई उपाय डॉक्टर का विकल्प नहीं**, और वे शुल्क लेने के बजाय यह साफ बता देते हैं।',
      ],
      image: '/images/religious.jpg',
      imageAlt: 'गुवाहाटी, असम में संतान चाहने वाले जोड़ों के लिए कामाख्या मंदिर में संतान पूजा के दौरान अनुष्ठान दीपक',
      deep: [
        {
          h2: 'वास्तव में क्या जांचा जाता है — दो नहीं, चार कुंडलियां',
          p: [
            '<strong>यहां चार कुंडलियां मायने रखती हैं:</strong> दोनों साथियों की जन्म कुंडलियां, और पंचम भाव तथा गर्भधारण की अवधियों के लिए माता की कुंडली।',
            '<strong>विशिष्ट कारक जांचे जाते हैं:</strong>',
            '• लग्न का पंचम भाव, पंचम स्वामी की स्थिति और बल',
            '• दोनों साथियों के नवांश (D-9) की स्थिति',
            '• दोनों साथियों का वर्तमान महादशा और अंतर्दशा',
            '• बृहस्पति का गोचर — जिसका गर्भधारण से पारंपरिक और सुप्रलेखित संबंध है',
            '• पंचम भाव पर शनि की दृष्टि (अक्सर अनदेखी लेकिन महत्वपूर्ण)',
            '• पंचम भाव या उसके स्वामी को प्रभावित करता राहु/केतु अक्ष',
            '',
            '<strong>नक्षत्र दोष</strong> की विशेष जांच इसलिए की जाती है क्योंकि यह सबसे आम रूप से बताया जाने वाला कारण है और सबसे ज्यादा बढ़ा-चढ़ाकर बताया भी जाता है। पारंपरिक अभ्यास में यह एक वास्तविक विचारणीय बात है, लेकिन यह **जन्म-कुंडली की एक विशेषता का वर्णन है, निर्णय नहीं**: झंडांकित दोष वाले कई लोग बिना कठिनाई के गर्भधारण करते हैं, और कुछ बिना दोष के नहीं करते। आकलन यह है कि यह मौजूद है, सक्रिय है, और वास्तव में मामले से प्रासंगिक है — बजाय यह मानने के कि यह परिणाम तय करता है।',
          ],
        },
        {
          h2: 'उपाय में क्या शामिल होता है — और लागत क्या',
          p: [
            '<strong>जहां दोष सक्रिय है:</strong> शास्त्रीय उपाय एक विशिष्ट मंत्र है जिसकी गिनती, समय, और अवधि तय होती है, कभी-कभी कामाख्या में अनुष्ठान (संतान पूजा) के साथ। यह एक सुपरिभाषित प्रथा है और शुरू करने से पहले पूरी तरह बता दी जाती है।',
            '<strong>जहां कठिनाई मुख्यतः समय की है:</strong> सिफारिश आपकी अपेक्षा से सरल और सस्ती हो सकती है — अगले 18-24 महीनों में अधिक अनुकूल अवधियां पहचानना, ताकि योजनाबद्ध गर्भधारण उनमें से किसी एक में हो, संयोग पर छोड़े जाने के बजाय।',
            '<strong>जहां कुंडली बाधा नहीं है:</strong> वह भी बताया जाएगा। कठिनाई के दो सबसे सामान्य वास्तविक कारण हैं: प्रासंगिक चिकित्सकीय जांच के लिए पर्याप्त जल्दी परीक्षण न होना, और चिकित्सकीय कारक जिनके लिए डॉक्टर चाहिए। जो चिकित्सक कभी यह निष्कर्ष न निकाले कि मामले में चिकित्सकीय जांच आवश्यक है, वह आकलन नहीं कर रहा — बेच रहा है।',
          ],
        },
        {
          h2: 'परामर्श — क्या लाएं, क्या उम्मीद करें',
          p: [
            'दोनों जन्म विवरण लाएं, यदि ज्ञात हो तो मिनट तक सटीक, और कोई पिछली कुंडली या चिकित्सकीय रिपोर्ट। परामर्श निःशुल्क है, और यह वास्तव में परामर्श है: आपको बताया जाएगा कि कुंडलियां क्या संकेत देती हैं, एक उपाय में क्या शामिल होगा, लागत क्या होगी, और ईमानदार सीमाएं क्या हैं।',
            'कोई जल्दबाजी नहीं, कोई सीमित समय-सीमा नहीं, और यह दावा नहीं कि देरी से कुछ बदलेगा। यह भी साफ कहना उचित है कि **कोई चिकित्सक किसी दूसरे व्यक्ति को प्रभावित नहीं कर सकता**, और शुल्क लेकर ऐसा वादा करने वाली कोई साइट उपाय नहीं दे रही। परामर्श का सबसे मूल्यवान परिणाम ईमानदार उत्तर है — चाहे वह उपाय ठीक हो या आपको पुजारी नहीं, डॉक्टर चाहिए।',
          ],
        },
        {
          h2: 'संतान उपाय के लिए कामाख्या बनाम मायोंग',
          p: [
            '<strong>कामाख्या मंदिर:</strong> शक्तिपीठ पर संतान पूजा (योनि पूजा = रचनात्मक शक्ति), बृहस्पति गोचर उपाय, देवी की रचनात्मक ऊर्जा से जुड़े उपाय।',
            '<strong>मायोंग आश्रम:</strong> पीढ़ीगत वंश उपाय संतान दोष के लिए, ताड़पत्र परंपरा से नक्षत्र दोष मंत्र साधना, जोड़े के लिए दीर्घकालिक मंत्र अभ्यास।',
            'चुनाव परामर्श के दौरान किया जाता है, विशिष्ट दोष और कुंडली विन्यास के आधार पर।',
          ],
        },
        {
          h2: 'चिकित्सकीय ईमानदारी — वह रेखा जिसे हम पार नहीं करेंगे',
          p: [
            '• हम बांझपन "ठीक करने" का दावा नहीं करते — वह चिकित्सकीय निदान है',
            '• हम IVF, IUI, हार्मोनल उपचार, या सर्जिकल सुधार का विकल्प नहीं बनते',
            '• हम संतान की गारंटी नहीं देते — कोई ईमानदार चिकित्सक नहीं दे सकता',
            '• हम **करते हैं** ज्योतिषीय बाधाओं, अनुकूल विंडो, और पारंपरिक उपायों की पहचान',
            '• हम **करते हैं** "पहले डॉक्टर देखें" जब कुंडलियां चिकित्सकीय कारक संकेत देती हैं',
            '• पहला परामर्श निःशुल्क है — ईमानदार दूसरी राय के लिए इसका उपयोग करें',
          ],
        },
      ],
      faqs: [
        {
          q: 'क्या नक्षत्र दोष ठीक किया जा सकता है?',
          a: 'यह जन्म-कुंडली की विशेषता है, इसलिए इसे हटाया नहीं जा सकता। पारंपरिक प्रथा उसके प्रभाव को संबोधित करती है, विशिष्ट मंत्र और अनुष्ठान के माध्यम से। झंडांकित दोष वाले कई जोड़े बिना कठिनाई के गर्भधारण करते हैं। आकलन यह है कि यह मौजूद है, सक्रिय है, और वास्तव में प्रासंगिक है — धारणा नहीं।',
        },
        {
          q: 'क्या दोनों साथियों की जन्म तिथि चाहिए?',
          a: 'हां। दोष किसी भी कुंडली में हो सकता है और केवल संयोजन में सक्रिय हो सकता है, इसलिए केवल एक साथी की कुंडली पढ़ना अधूरा और संभावित भ्रामक उत्तर देता है। यदि उपलब्ध हो तो मिनट-स्तरीय सटीक जन्म समय सर्वोत्तम है।',
        },
        {
          q: 'क्या यह चिकित्सकीय सलाह का विकल्प है?',
          a: 'नहीं, और यह स्पष्ट रखना महत्वपूर्ण है। जहां चिकित्सकीय कारक है, वहां डॉक्टर पहला कदम है। कोई ज्योतिषी निदान नहीं कर सकता, और जो चिकित्सक प्रजनन के लिए चिकित्सकीय जांच की जगह लेने का दावा करे, वह नुकसान पहुंचा रहा है। जहां कुंडलियां कुछ नहीं कहतीं, तो यही बताया जाएगा।',
        },
        {
          q: 'इसकी लागत कितनी है?',
          a: 'पहला परामर्श निःशुल्क है और इसमें दोनों कुंडलियों का पठन और ईमानदार आकलन शामिल है। यदि उपाय उपयुक्त हो, तो कुछ भी शुरू करने से पहले निश्चित राशि बताई जाती है। कोई मासिक व्यवस्था नहीं, कोई पैकेज नहीं।',
        },
        {
          q: 'कामाख्या संतान पूजा क्या है?',
          a: 'कामाख्या मंदिर (शक्तिपीठ) पर एक अनुष्ठान जो देवी की रचनात्मक शक्ति (योनि = सृष्टि का स्रोत) का आह्वान करता है संतान चाहने वाले जोड़ों के लिए। विशिष्ट मुहूर्त पर किया जाता है। गारंटी नहीं — एक पारंपरिक उपचारात्मक प्रथा।',
        },
        {
          q: 'क्या यह मदद कर सकता है यदि हमारे IVF चक्र विफल हुए हैं?',
          a: 'ज्योतिषीय आकलन चिकित्सकीय इतिहास से स्वतंत्र है। यह अगले प्रयास के लिए अनुकूल विंडो या समय कारक पहचान सकता है। लेकिन यह चिकित्सकीय उपचार का विकल्प नहीं है। कई जोड़े दोनों उपयोग करते हैं — शरीर के लिए चिकित्सकीय, समय के लिए ज्योतिषीय।',
        },
      ],
      testimonial: null,
    },
  },

  // =====================================================================
  {
    slug: 'evil-eye-removal',
    file: 'evil-eye-removal',
    icon: 'shield',
    priority: '0.85',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Evil Eye & Nazar Removal Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Evil eye (nazar/drishti dosh) removal at Kamakhya & Mayong by Deepak Tantrik. Honest assessment - rule out ordinary causes. Free consult. +91 9706801250.',
    keywords: [
      'evil eye removal',
      'drishti dosh remedy',
      'nazar removal kamakhya',
      'evil eye tantrik guwahati',
      'best tantrik in kamakhya',
      'mayong assam tantrik',
      'kamakhya tantrik contact number',
      'nazar dosh nivaran',
      'buri nazar hatane ke upay',
      'drishti dosh upay',
    ],
    h1: 'Evil Eye (Nazar/Drishti Dosh) Removal at Kamakhya Temple & Mayong Ashram',
    sub: 'Honest assessment first — ordinary causes ruled out before any spiritual remedy. Not every misfortune is nazar.',
    h2: 'Drishti Dosh: What It Is, What It Is Not, and Why Most Cases Are Ordinary',
    intro: [
      'Drishti dosh (nazar, evil eye) is the most widely believed condition in this region and the least rigorously defined. It is used to describe a general run of misfortune, heaviness in a house, persistent unexplained illness, a family where things go wrong repeatedly, or a person whom trouble seems to follow. That breadth is the problem: a description that fits almost anything explains almost anything.',
      'The useful approach is to **work backwards**. What actually happened? When did it start? Has anything changed since? Is there an ordinary explanation that has been checked? In many cases there is: a genuine illness needing a doctor, a financial mistake, a relationship problem, a workplace conflict, an untreated structural fault in a building, or a planetary period in the kundli that plainly corresponds to the difficulty. A remedy applied on top of an unexamined ordinary cause does nothing — and sometimes delays the correct action.',
      'Only once ordinary explanations are exhausted is a spiritual cause assessed. That is the order, and it is why the consultation is free and honest — not a ritual booked in advance.',
    ],
    image: '/images/religious.jpg',
    imageAlt: 'Oil lamps and vermilion at a Kamakhya Temple puja for nazar and evil eye removal assessment',
    deep: [
      {
        h2: 'Common Patterns People Bring — And What Actually Explains Them',
        p: [
          '<strong>Pattern 1:</strong> A house where accidents, thefts, illness, or conflict recur — and the recurrence follows particular people or particular rooms.<br><strong>Ordinary check:</strong> Structural/electrical fault, carbon monoxide, mould, geopathic stress.',
          '<strong>Pattern 2:</strong> A person whose business or marriage deteriorates repeatedly after other people visit.<br><strong>Ordinary check:</strong> Jealousy (real, not magical), communication breakdown, external stress.',
          '<strong>Pattern 3:</strong> Sudden unexplained illness with clean medical results.<br><strong>Ordinary check:</strong> Thyroid, vitamin deficiency, autoimmune, sleep apnoea, anxiety/depression — all mimic "mystery illness."',
          '<strong>Pattern 4:</strong> Persistent bad luck that stops the moment a person leaves.<br><strong>Ordinary check:</strong> Coincidence bias, confirmation bias, or a real environmental trigger tied to that person\'s presence.',
          '',
          '<strong>Each has a plausible ordinary explanation worth exhausting first.</strong> When a practitioner accepts the spiritual explanation first, the real cause is left in place for years, and the customer pays for that delay. The order matters more than the remedy.',
        ],
      },
      {
        h2: 'Nazar Dosh (Evil Eye) vs Black Magic (Kala Jadoo) — The Difference Matters',
        p: [
          '<strong>Nazar Dosh (Drishti Dosh / Evil Eye):</strong>',
          '• Caused by envy, jealousy, or excessive admiration (even well-meaning)',
          '• Symptoms: sudden downturn on a thriving business, healthy child, happy couple',
          '• Often reversible with simpler remedies (lemon-chilli, salt, specific mantras, protective kavach)',
          '• Can affect anyone, anytime — no "enemy" required',
          '',
          '<strong>Black Magic (Kala Jadoo / Abhichara):</strong>',
          '• Deliberate, targeted ritual performed by someone with intent to harm',
          '• Requires a practitioner, materials, and a specific target',
          '• Symptoms more severe, persistent, and targeted',
          '• Often involves bandhan (binding), maran (death), uchchatan (separation), vidveshan (discord)',
          '',
          '<strong>Why the distinction matters:</strong> Nazar remedies are simpler and faster. Black magic removal is more complex, takes longer, and requires assessment of what *kind* of working was done. A genuine practitioner will tell you which you\'re dealing with — or neither.',
        ],
      },
      {
        h2: 'How a Remedy Is Decided — The Assessment Process',
        p: [
          'If a spiritual cause is assessed as present, the question is: what kind?',
          '• <strong>Classical nazar dosh:</strong> Treated with a specific remedy, a day and time, sometimes a physical measure at the site (lemon, chilli, salt, mirror, protective thread).',
          '• <strong>Heavier underlying pattern:</strong> Often not nazar at all but a binding (bandhan) or black magic working — a different problem, different remedy, takes longer.',
          '',
          'This distinction is why people arriving for "nazar removal" sometimes discover they\'re dealing with something more serious. It is also why Deepak Tantrik works at both locations: the temple (Kamakhya) for remedies tied to Shakti Peetha authority; the ashram (Mayong) for lineage-based protective work.',
        ],
      },
      {
        h2: 'What You Should Expect to Be Told — The Honest Protocol',
        p: [
          'An honest answer, **including the answer that there is nothing here that needs a remedy**. It happens. A great deal of what is brought as a spiritual problem is a solvable ordinary problem — and saying so costs a fee and occasionally a customer.',
          'If a remedy is appropriate, expect:',
          '• Specific description of what will be done, where (Kamakhya/Mayong), when',
          '• What it costs — fixed amount, quoted upfront',
          '• Realistic timeline — usually weeks, not days',
          '• What it will NOT achieve — stated plainly',
          '• Confidentiality — the consultation is private, not a story you tell to explain your difficulties to others',
        ],
      },
      {
        h2: 'Kamakhya vs Mayong for Nazar/Black Magic Removal',
        p: [
          '<strong>Kamakhya Temple (Shakti Peetha):</strong> Nazar dosh removal using goddess\'s protective power, lighter black magic workings, protective kavach tied to site authority.',
          '<strong>Mayong Ashram (Lineage):</strong> Deeper black magic workings (bandhan, maran, uchchatan), generational curses, complex bindings requiring palm-leaf tradition knowledge.',
          'The choice is made during assessment — you are told which and why before any travel.',
        ],
      },
      {
        h2: 'Green Flags — Signs of a Genuine Practitioner',
        p: [
          '✅ Offers free first consultation with no obligation',
          '✅ Has a physical office you can visit (Kamakhya Temple office, Mayong Ashram)',
          '✅ States lineage and initiation clearly (7-generation Mayong, Kamakhya diksha)',
          '✅ Explains limitations honestly — no guaranteed results',
          '✅ Quotes fixed fee upfront before any work begins',
          '✅ Refuses negative/harmful work',
          '✅ Same direct contact number everywhere: +91 9706801250',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is drishti dosh and how do you tell if it is present?',
        a: 'It is a traditional description rather than a precise diagnosis, which is why the first step is exhausting ordinary explanations. What actually happened, when it started, and whether anything has changed is more informative than the label, because the label fits almost any pattern of misfortune.',
      },
      {
        q: 'Is evil eye removal possible?',
        a: 'Where a nazar dosh is assessed as genuinely present, a specific remedy tied to the site and the timing is available. But many cases brought as nazar turn out to be a black magic working or an unexamined ordinary problem — the first is more serious, the third needs no ritual at all.',
      },
      {
        q: 'Do you need to visit the temple?',
        a: 'For remedies tied to Kamakhya, yes — both locations are walk-in. The consultation itself can be taken by phone or WhatsApp, and he will tell you which location is appropriate for your case before you travel.',
      },
      {
        q: 'Is my problem confidential?',
        a: 'Yes. Everything discussed is confidential as a working rule of the practice, not a courtesy. No visitor is asked to be named or photographed, and case details are not published.',
      },
      {
        q: 'How do I know if it\'s nazar or black magic?',
        a: 'A genuine assessment (kundli + situation review) separates them. Nazar = envy/admiration, simpler remedies. Black magic = deliberate targeted ritual, more complex. Free assessment on +91 9706801250.',
      },
      {
        q: 'Can nazar affect a business?',
        a: 'Yes. Sudden unexplained downturn on a thriving business is a classic nazar pattern. But first: check accounts, market, competition, staff issues. If all ordinary causes are ruled out, assessment proceeds.',
      },
      {
        q: 'What is the cost of nazar removal?',
        a: 'First consultation free. If remedy indicated, fixed fee quoted upfront. Depends on type (nazar vs black magic), location (Kamakhya/Mayong), complexity. No packages, no monthly fees.',
      },
    ],
    testimonial: null,
    related: ['black-magic-removal-kamakhya', 'best-tantrik-mayong', 'tantrik-baba-guwahati', 'contact', 'black-magic-symptoms-signs', 'verify'],

    hi: {
      title: 'नज़र दोष हटाने के उपाय कामाख्या और मायोंग | दीपक तांत्रिक',
      desc:
        'कामाख्या और मायोंग में दीपक तांत्रिक द्वारा नज़र दोष हटाने के उपाय। पहले ईमानदार आकलन — सामान्य कारणों को खारिज करें। निःशुल्क परामर्श। +91 9706801250।',
      keywords: [
        'नज़र दोष हटाने के उपाय',
        'दृष्टि दोष निवारण',
        'बुरी नज़र कामाख्या',
        'नज़र तांत्रिक गुवाहाटी',
        'कामाख्या में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग असम तांत्रिक',
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'नज़र दोष निवारण',
        'बुरी नज़र हटाने के उपाय',
        'दृष्टि दोष उपाय',
      ],
      h1: 'कामाख्या मंदिर और मायोंग आश्रम में नज़र दोष (दृष्टि दोष/बुरी नज़र) हटाने के उपाय',
      sub: 'पहले ईमानदार आकलन — किसी भी आध्यात्मिक उपाय से पहले सामान्य कारणों को खारिज किया जाता है। हर दुर्भाग्य नज़र नहीं होता।',
      h2: 'दृष्टि दोष: यह क्या है, क्या नहीं, और क्यों अधिकांश मामले सामान्य हैं',
      intro: [
        'दृष्टि दोष (नज़र, बुरी नज़र) इस क्षेत्र में सबसे व्यापक रूप से मानी जाने वाली स्थिति है और सबसे कम सख्ती से परिभाषित भी। इसका उपयोग सामान्य दुर्भाग्य की श्रृंखला, घर में भारीपन, लगातार अस्पष्ट बीमारी, एक परिवार जहां चीजें बार-बार गलत होती हैं, या एक व्यक्ति जिसके पीछे मुसीबतें लगती हैं — का वर्णन करने के लिए किया जाता है। यही व्यापकता समस्या है: जो विवरण लगभग हर चीज़ पर लागू होता है, वह लगभग हर चीज़ की व्याख्या भी कर देता है।',
        'उपयोगी दृष्टिकोण है **पीछे से काम करना**। वास्तव में क्या हुआ? कब शुरू हुआ? तब से कुछ बदला? क्या कोई सामान्य स्पष्टीकरण जांचा गया? कई मामलों में होता है: डॉक्टर की जरूरत वाली असली बीमारी, एक वित्तीय गलती, एक संबंध समस्या, एक कार्यस्थल संघर्ष, एक अनुपचारित संरचनात्मक दोष इमारत में, या कुंडली में एक ग्रह अवधि जो स्पष्ट रूप से कठिनाई से मेल खाती है। अनजांचे सामान्य कारण पर उपाय लगाने से कुछ नहीं होता — और कभी-कभी सही कार्रवाई में देरी भी होती है।',
        'केवल एक बार सामान्य स्पष्टीकरण समाप्त हो जाने पर आध्यात्मिक कारण का आकलन किया जाता है। यही क्रम है, और इसीलिए परामर्श निःशुल्क और ईमानदार है — पहले से बुक किया गया अनुष्ठान नहीं।',
      ],
      image: '/images/religious.jpg',
      imageAlt: 'नज़र और बुरी नज़र हटाने के आकलन के लिए कामाख्या मंदिर में पूजा में तेल के दीपक और सिंदूर',
      deep: [
        {
          h2: 'सामान्य पैटर्न जो लोग लाते हैं — और उनकी वास्तविक व्याख्या',
          p: [
            '<strong>पैटर्न 1:</strong> ऐसा घर जहां दुर्घटनाएं, चोरियां, बीमारी, या संघर्ष बार-बार होते हैं — और पुनरावृत्ति विशेष व्यक्तियों या विशेष कमरों का अनुसरण करती है।<br><strong>सामान्य जांच:</strong> संरचनात्मक/विद्युत दोष, कार्बन मोनोऑक्साइड, फफूंद, भू-पैथिक तनाव।',
            '<strong>पैटर्न 2:</strong> ऐसा व्यक्ति जिसका व्यापार या विवाह अन्य लोगों के मिलने के बाद बार-बार बिगड़ता है।<br><strong>सामान्य जांच:</strong> ईर्ष्या (वास्तविक, जादुई नहीं), संचार टूटना, बाहरी तनाव।',
            '<strong>पैटर्न 3:</strong> साफ चिकित्सकीय परिणामों के साथ अचानक अस्पष्ट बीमारी।<br><strong>सामान्य जांच:</strong> थायरॉइड, विटामिन की कमी, ऑटोइम्यून, स्लीप एपनिया, चिंता/अवसाद — सभी "रहस्यमय बीमारी" की नकल करते हैं।',
            '<strong>पैटर्न 4:</strong> लगातार बुरी किस्मत जो व्यक्ति के जाते ही रुक जाती है।<br><strong>सामान्य जांच:</strong> संयोग पूर्वाग्रह, पुष्टि पूर्वाग्रह, या उस व्यक्ति की उपस्थिति से जुड़ा वास्तविक पर्यावरणीय ट्रिगर।',
            '',
            '<strong>प्रत्येक की एक प्रशंसनीय सामान्य व्याख्या है जिसे पहले पूरी तरह जांचा जाना चाहिए।</strong> जब चिकित्सक पहले आध्यात्मिक व्याख्या स्वीकार कर लेता है, तो असली कारण वर्षों तक बना रहता है, और ग्राहक उस विलंब की कीमत चुकाता है। क्रम उपाय से अधिक महत्वपूर्ण है।',
          ],
        },
        {
          h2: 'नज़र दोष (बुरी नज़र) बनाम काला जादू — अंतर मायने रखता है',
          p: [
            '<strong>नज़र दोष (दृष्टि दोष / बुरी नज़र):</strong>',
            '• ईर्ष्या, जलन, या अत्यधिक प्रशंसा (भली इरादे वाली भी) के कारण',
            '• लक्षण: फलते-फूलते व्यापार, स्वस्थ बच्चे, खुश जोड़े पर अचानक गिरावट',
            '• अक्सर सरल उपायों से प्रतिवर्ती (नींबू-मिर्च, नमक, विशिष्ट मंत्र, सुरक्षा कवच)',
            '• किसी को भी, कभी भी प्रभावित कर सकता है — कोई "दुश्मन" आवश्यक नहीं',
            '',
            '<strong>काला जादू (काला जादू / अभिचार):</strong>',
            '• जानबूझकर, लक्षित अनुष्ठान किसी के द्वारा हानि पहुंचाने के इरादे से किया गया',
            '• एक चिकित्सक, सामग्री, और एक विशिष्ट लक्ष्य की आवश्यकता',
            '• लक्षण अधिक गंभीर, लगातार, और लक्षित',
            '• अक्सर बंधन, मारण (मृत्यु), उच्चाटन (अलगाव), विद्वेषण (कलह) शामिल',
            '',
            '<strong>अंतर क्यों मायने रखता है:</strong> नज़र के उपाय सरल और तेज हैं। काला जादू हटाना अधिक जटिल, लंबा, और यह आकलन मांगता है कि *किस प्रकार* का कार्य किया गया था। एक वास्तविक चिकित्सक आपको बताएगा कि आप किससे निपट रहे हैं — या कोई नहीं।',
          ],
        },
        {
          h2: 'उपाय का निर्णय कैसे होता है — आकलन प्रक्रिया',
          p: [
            'यदि आध्यात्मिक कारण मौजूद पाया जाता है, तो प्रश्न है: किस प्रकार का?',
            '• <strong>शास्त्रीय नज़र दोष:</strong> एक विशिष्ट उपाय, एक दिन और समय, कभी-कभी स्थान पर एक भौतिक उपाय (नींबू, मिर्च, नमक, दर्पण, सुरक्षा धागा) के साथ उपचारित।',
            '• <strong>भारी अंतर्निहित पैटर्न:</strong> अक्सर नज़र नहीं बल्कि एक बंधन या काला जादू कार्य — एक अलग समस्या, अलग उपाय, अधिक समय लेता है।',
            '',
            'यह अंतर वह है जिसके कारण "नज़र हटाने" के लिए आने वाले लोग कभी-कभी पाते हैं कि वे कुछ अधिक गंभीर से निपट रहे हैं। यह भी कारण है कि दीपक तांत्रिक दोनों स्थानों पर काम करते हैं: मंदिर (कामाख्या) शक्तिपीठ अधिकार से जुड़े उपायों के लिए; आश्रम (मायोंग) वंश-आधारित सुरक्षात्मक कार्य के लिए।',
          ],
        },
        {
          h2: 'आपको क्या बताया जाना चाहिए — ईमानदार प्रोटोकॉल',
          p: [
            'एक ईमानदार उत्तर, **इस उत्तर सहित कि यहां ऐसा कुछ नहीं है जिसके लिए उपाय चाहिए**। ऐसा होता है। आध्यात्मिक समस्या के रूप में लाई गई बहुत सी बातें वास्तव में हल होने योग्य सामान्य समस्या होती हैं — और यह कहने में शुल्क और कभी-कभी ग्राहक का नुकसान होता है।',
            'यदि उपाय उपयुक्त है, तो अपेक्षा करें:',
            '• क्या किया जाएगा, कहां (कामाख्या/मायोंग), कब — विशिष्ट विवरण',
            '• लागत क्या — निश्चित राशि, पहले से बताई गई',
            '• यथार्थवादी समयसीमा — आमतौर पर सप्ताह, दिन नहीं',
            '• यह क्या *नहीं* हासिल करेगा — साफ शब्दों में बताया गया',
            '• गोपनीयता — परामर्श निजी है, दूसरों को अपनी कठिनाइयां समझाने के लिए कहानी नहीं',
          ],
        },
        {
          h2: 'नज़र/काला जादू हटाने के लिए कामाख्या बनाम मायोंग',
          p: [
            '<strong>कामाख्या मंदिर (शक्तिपीठ):</strong> देवी की सुरक्षात्मक शक्ति का उपयोग करके नज़र दोष हटाना, हल्के काला जादू कार्य, स्थान अधिकार से जुड़ा सुरक्षा कवच।',
            '<strong>मायोंग आश्रम (वंश):</strong> गहरे काला जादू कार्य (बंधन, मारण, उच्चाटन), पीढ़ीगत श्राप, जटिल बंधन जिनके लिए ताड़पत्र परंपरा ज्ञान आवश्यक।',
            'चुनाव आकलन के दौरान किया जाता है — किसी भी यात्रा से पहले आपको बताया जाता है कि कौन सा और क्यों।',
          ],
        },
        {
          h2: 'खतरे के संकेत — जब कोई डर बेच रहा है, आकलन नहीं',
          p: [
            '❌ बातचीत से पहले भुगतान की मांग',
            '❌ निश्चित दिनों (3/7/11/21) में 100% गारंटीड परिणाम का वादा',
            '❌ "एकमात्र" होने का दावा जो मदद कर सकता है',
            '❌ कोई भौतिक पता नहीं, कोई वंश नहीं, कोई सत्यापन योग्य प्रमाण नहीं',
            '❌ किसी विशिष्ट व्यक्ति को नुकसान पहुंचाने, नियंत्रित करने, या "हटाने" की पेशकश',
            '❌ भय की भाषा: "तुम मर जाओगे," "परिवार नष्ट हो जाएगा," "समय निकल रहा है"',
            '❌ असत्यापित लिंक/तीसरे पक्ष के माध्यम से भुगतान मांगना',
          ],
        },
      ],
      faqs: [
        {
          q: 'दृष्टि दोष क्या है और यह मौजूद है या नहीं कैसे पता चलेगा?',
          a: 'यह पारंपरिक वर्णन है, सटीक निदान नहीं, इसीलिए पहला कदम सामान्य व्याख्याएं पूरी तरह जांचना है। वास्तव में क्या हुआ, कब शुरू हुआ, और कुछ बदला या नहीं, यह लेबल से अधिक जानकारी देता है, क्योंकि लेबल लगभग किसी भी असफलता के पैटर्न पर लागू होता है।',
        },
        {
          q: 'क्या बुरी नज़र हटाई जा सकती है?',
          a: 'जहां नज़र दोष वास्तव में मौजूद पाया जाए, वहां उस स्थान और समय से जुड़ा विशिष्ट उपाय उपलब्ध है। लेकिन अक्सर नज़र के रूप में आए मामले काले जादू का काम निकलते हैं या जांचा नहीं गया सामान्य समस्या — पहला अधिक गंभीर है, तीसरे के लिए किसी अनुष्ठान की आवश्यकता ही नहीं है।',
        },
        {
          q: 'क्या मंदिर जाना पड़ेगा?',
          a: 'कामाख्या से जुड़े उपायों के लिए हां, और दोनों स्थान सीधे जाने योग्य हैं। परामर्श फोन या व्हाट्सएप पर लिया जा सकता है, और यात्रा से पहले वे बता देंगे कि आपके मामले के लिए कौन सा स्थान उपयुक्त है।',
        },
        {
          q: 'क्या मेरी समस्या गोपनीय रहेगी?',
          a: 'हां। चर्चा किया गया सब कार्य नियम के रूप में गोपनीय रहता है, शिष्टाचार नहीं। किसी मेहमान का नाम लेने या फोटो लेने के लिए कहा नहीं जाता, और इस साइट पर ऐसी ग्राहक कहानियां नहीं हैं जिन्हें स्वतंत्र रूप से सत्यापित नहीं किया जा सकता।',
        },
        {
          q: 'कैसे जानूं कि यह नज़र है या काला जादू?',
          a: 'एक वास्तविक आकलन (कुंडली + स्थिति समीक्षा) उन्हें अलग करता है। नज़र = ईर्ष्या/प्रशंसा, सरल उपाय। काला जादू = जानबूझकर लक्षित अनुष्ठान, अधिक जटिल। +91 9706801250 पर निःशुल्क आकलन।',
        },
        {
          q: 'क्या नज़र व्यापार को प्रभावित कर सकती है?',
          a: 'हां। फलते-फूलते व्यापार पर अचानक अस्पष्ट गिरावट एक क्लासिक नज़र पैटर्न है। लेकिन पहले: हिसाब, बाजार, प्रतिस्पर्धा, कर्मचारी मुद्दे जांचें। यदि सभी सामान्य कारण खारिज हो जाएं, तो आकलन आगे बढ़ता है।',
        },
        {
          q: 'नज़र हटाने की लागत क्या है?',
          a: 'पहला परामर्श निःशुल्क। यदि उपाय संकेतित हो, निश्चित शुल्क पहले से बताया जाता है। प्रकार (नज़र बनाम काला जादू), स्थान (कामाख्या/मायोंग), जटिलता पर निर्भर। कोई पैकेज नहीं, कोई मासिक शुल्क नहीं।',
        },
      ],
      testimonial: null,
    },
  },

  // =====================================================================
  {
    slug: 'kundli-consultation',
    file: 'kundli-consultation',
    icon: 'star',
    priority: '0.85',
    changefreq: 'monthly',
    hasHi: true,

    title: 'Kundli Consultation Kamakhya & Mayong | Deepak Tantrik',
    desc:
      'Kundli/horoscope consultation with Deepak Tantrik at Kamakhya & Mayong. Both charts read for marriage/compatibility. Free consult. +91 9706801250',
    keywords: [
      'kundli consultation',
      'horoscope reading kamakhya',
      'janam patri advice tantrik',
      'kundli matching for marriage',
      'best tantrik in kamakhya',
      'mayong assam tantrik',
      'kundli reading online',
      'birth chart consultation',
      'astrology consultation guwahati',
    ],
    h1: 'Kundli Consultation at Kamakhya Temple & Mayong Ashram',
    sub: 'Question-based reading — not a generic report. Both charts read for marriage/compatibility. Plain language, no package, no upsell. Free first consultation.',
    h2: 'A Reading Should Answer a Question — Not Describe a Sign',
    intro: [
      'The most common complaint about astrologers is that a reading is generic: a page of descriptions of a sign, a list of favourable colours, a warning to avoid travel in a particular year. It may be accurate as a description of the chart and useless as an answer — because nobody asked a question.',
      'A consultation here starts from **the question**. What is actually being decided, by when, and what the person is trying to understand. The chart is then read **against that question**, which means the same birth data produces a different reading for a marriage question, a career question, and a business-timing question — and only the parts relevant to the question are discussed.',
      'Where two charts are involved, **both are read together**. This matters more in practice than the price list suggests: compatibility is a property of the relationship between two charts, and reading one against a list of rules is not the same as reading them against each other.',
    ],
    image: '/images/portrait.jpg',
    imageAlt: 'Deepak Tantrik reading a birth chart for kundli consultation at Mayong Ashram, Assam',
    deep: [
      {
        h2: 'What You Need to Bring',
        p: [
          'For each person whose chart is being read: <strong>date of birth, time of birth (as accurately as known), and place of birth</strong>. Time of birth is the difference between a precise reading and a vague one — because the ascendant, the house positions, and the drik and vipreet placements all depend on it.',
          'Most Indian birth records give a time; if yours is approximate, <strong>say so</strong> — because a reading built on a guessed time should be treated as approximate.',
          'It also helps to bring the <strong>actual question</strong>, and any date that matters. A marriage question, a business partnership, a property decision, a childlessness question, and a timing question all produce different readings from the same chart — and specific dates let the answer be specific.',
        ],
      },
      {
        h2: 'What a Reading Covers — And What It Does Not',
        p: [
          '<strong>Covered:</strong> The lagna and its lord, the Moon sign and nakshatra, the periods currently running for each planet (mahadasha/antardasha), and the houses relevant to the question. From that: the pattern of the periods, the periods ahead that are difficult and why, the periods that are more open, and what tends to produce the result being asked about.',
          '',
          '<strong>Not covered (and anyone claiming otherwise is not doing astrology):</strong>',
          '• It does not predict a date of death',
          '• It does not tell you what another person will decide',
          '• It cannot be made to say a particular thing',
          '• It does not replace medical, legal, or financial advice',
          '',
          '<strong>Equally important:</strong> A chart read honestly will sometimes say that the question is not astrological — which happens more often than a practitioner in this line of business usually admits. If the chart indicates nothing relevant, you will be told that.',
        ],
      },
      {
        h2: 'Cost and What Happens Next — Transparent, No Packages',
        p: [
          '<strong>First consultation: FREE.</strong> It is a real consultation: the chart is read, the question is addressed, and you are told what the reading indicates.',
          'If a remedy is indicated: it is described in full and quoted as a <strong>fixed amount before anything is done</strong>. If none is indicated, you are told that — and there is nothing further to buy.',
          'There is no package, no annual subscription, no report sold in advance, and no follow-up call used to introduce a new problem. The only recurring cost would be a remedy you have agreed to, and a further consultation is a separate conversation.',
        ],
      },
      {
        h2: 'Marriage Compatibility — Why Both Charts Are Non-Negotiable',
        p: [
          'Compatibility is a property of the **relationship between two charts** — not a checklist applied to one. Reading one alone gives an incomplete answer because:',
          '• The seventh house of each chart interacts with the other\'s planets',
          '• Navamsa (D-9) compatibility reveals the deeper karmic bond',
          '• The mahadasha/antardasha interplay shows when the relationship will be tested or supported',
          '• Mangal dosha, Nadi dosha, Bhakoot dosha — all require both charts',
          '',
          'Bring both sets of birth details. If one partner\'s time is unknown, say so — the reading will be firmer on some points and softer on others, and that will be stated honestly.',
        ],
      },
      {
        h2: 'Business & Career Timing — Muhurat from the Chart',
        p: [
          'For business launches, registrations, funding rounds, key hires, or property purchases: the chart is read for the <strong>periods of opportunity and obstruction</strong>. The panchang is consulted for the exact muhurat. This is a scheduling decision based on your chart — not a ritual. Often the least expensive and most practical part of the consultation.',
        ],
      },
      {
        h2: 'Red Flags — What a Genuine Astrologer Will Never Do',
        p: [
          '❌ Promise "good news only" or tell you what you want to hear',
          '❌ Guarantee a specific outcome (marriage by X date, job in Y months)',
          '❌ Sell "remedies" without first reading the chart against a question',
          '❌ Claim to change another person\'s decisions through astrology',
          '❌ Package readings into "silver/gold/platinum" tiers',
          '❌ Use fear: "Saturn will destroy you," "Rahu is eating your luck"',
          '',
          '✅ <strong>Green flags (what Deepak Tantrik does):</strong> Free first reading, honest about limitations, reads both charts for marriage, explains what the chart CANNOT do, fixed fee for any remedy, direct phone +91 9706801250.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if I do not know my exact birth time?',
        a: 'An approximate time is workable but the reading should be treated as approximate, and it is better to say so than to invent a convenient time. Some features of a chart are stable across an hour and others are not, so the reading will be firmer on some points and softer on others.',
      },
      {
        q: 'Do you read both charts for marriage compatibility?',
        a: 'Yes, and both are needed. Compatibility is a property of the relationship between two charts rather than a checklist applied to one, so reading one alone gives an incomplete answer. Bring both sets of birth details.',
      },
      {
        q: 'Will you tell me what I want to hear?',
        a: 'No. If the chart indicates a difficult period, that is what you will be told, with the reason. A reading that only confirms what the client hoped for is worth nothing — and is the main thing people are paying to avoid.',
      },
      {
        q: 'How much does a kundli consultation cost?',
        a: 'The first consultation is free and includes the reading and an honest answer. If a remedy is indicated, it is quoted as a fixed amount before anything is performed. There is no package and no subscription.',
      },
      {
        q: 'Can you do the reading online/remotely?',
        a: 'Yes. The first consultation is by phone/WhatsApp on +91 9706801250. Birth details are shared, the chart is read, and the answer is given. No travel needed. Many clients are outside India.',
      },
      {
        q: 'What is the difference between a generic horoscope and your reading?',
        a: 'A generic horoscope describes your sign. A question-based reading answers your specific question using your chart — marriage timing, business launch, property decision, childlessness, career change. Only relevant parts are discussed.',
      },
      {
        q: 'Do you sell gemstones, yantras, or packages?',
        a: 'No. If a remedy is indicated (mantra, puja, muhurat), it is described and quoted as a fixed amount. No products sold, no packages, no upsell.',
      },
    ],
    testimonial: null,
    related: ['business-problem-solution', 'childless-problem-solution', 'husband-wife-dispute-mayong', 'contact', 'vashikaran-specialist-mayong', 'tantrik-consultation-guide'],

    hi: {
      title: 'कामाख्या और मायोंग में कुंडली परामर्श | दीपक तांत्रिक',
      desc:
        'दीपक तांत्रिक के साथ कुंडली परामर्श, कामाख्या और मायोंग। दोनों कुंडलियां पढ़ी जाती हैं। प्रश्न-आधारित पठन। निःशुल्क परामर्श। +91 9706801250',
      keywords: [
        'कुंडली परामर्श',
        'कुंडली पठन कामाख्या',
        'जन्म कुंडली सलाह तांत्रिक',
        'कुंडली मिलान विवाह',
        'कामाख्या में सर्वश्रेष्ठ तांत्रिक',
        'मायोंग असम तांत्रिक',
        'ऑनलाइन कुंडली पठन',
        'जन्म कुंडली परामर्श',
        'ज्योतिष परामर्श गुवाहाटी',
      ],
      h1: 'कामाख्या मंदिर और मायोंग आश्रम में कुंडली परामर्श',
      sub: 'प्रश्न-आधारित पठन — सामान्य रिपोर्ट नहीं। विवाह/अनुकूलता के लिए दोनों कुंडलियां। सरल भाषा, कोई पैकेज नहीं, कोई अतिरिक्त बिक्री नहीं। निःशुल्क पहला परामर्श।',
      h2: 'एक पठन को प्रश्न का उत्तर देना चाहिए — राशि का वर्णन नहीं',
      intro: [
        'ज्योतिषियों के बारे में सबसे आम शिकायत यह है कि पठन सामान्य होता है: राशि का एक पन्ना, शुभ रंगों की सूची, एक विशेष वर्ष में यात्रा से बचने की चेतावनी। यह चार्ट के वर्णन के रूप में सही हो सकता है और उत्तर के रूप में बेकार — क्योंकि किसी ने प्रश्न ही नहीं पूछा था।',
        'यहां परामर्श **प्रश्न से शुरू होता है**। वास्तव में क्या तय हो रहा है, कब तक, और व्यक्ति क्या समझना चाहता है। इसके बाद चार्ट **उसी प्रश्न के संदर्भ में** पढ़ा जाता है, यानी एक ही जन्म-आंकड़ा विवाह के प्रश्न, करियर के प्रश्न, और व्यापार-समय के प्रश्न पर अलग-अलग पठन देता है — और केवल प्रश्न से जुड़े हिस्सों पर चर्चा होती है।',
        'जहां दो कुंडलियां शामिल हों, **दोनों साथ पढ़ी जाती हैं**। व्यवहार में यह कीमत सूची से कहीं अधिक महत्वपूर्ण है: अनुकूलता दो चार्ट के बीच संबंध का गुण है, और एक को नियमों की सूची के सामने पढ़ना वही नहीं है जो दोनों को एक-दूसरे के सामने पढ़ना है।',
      ],
      image: '/images/portrait.jpg',
      imageAlt: 'मायोंग आश्रम, असम में कुंडली परामर्श के लिए जन्म कुंडली पढ़ते दीपक तांत्रिक',
      deep: [
        {
          h2: 'आपको क्या लाना है',
          p: [
            'हर व्यक्ति के लिए जिसकी कुंडली पढ़ी जानी है: <strong>जन्म तिथि, जन्म समय (जितना सही ज्ञात हो), और जन्म स्थान</strong>। जन्म समय ही सटीक पठन और अस्पष्ट पठन का अंतर है — क्योंकि लग्न, भाव स्थिति, और दृक तथा विपरीत योग सब उसी पर निर्भर हैं।',
            'अधिकांश भारतीय जन्म रिकॉर्ड में समय होता है; यदि आपका अनुमानित है, तो <strong>यह बताएं</strong> — क्योंकि अनुमानित समय पर बना पठन अनुमानित ही माना जाना चाहिए।',
            'वास्तविक प्रश्न लेकर आना भी उपयोगी है, और वह तिथि जो मायने रखती हो। विवाह का प्रश्न, व्यापार की साझेदारी, संपत्ति का निर्णय, संतान का प्रश्न, और समय का प्रश्न — एक ही कुंडली से अलग-अलग पठन निकलते हैं, और विशेष तिथियां उत्तर को विशिष्ट बनाने देती हैं।',
          ],
        },
        {
          h2: 'पठन में क्या शामिल होता है — और क्या नहीं',
          p: [
            '<strong>शामिल:</strong> लग्न और उसके स्वामी, चंद्र राशि और नक्षत्र, प्रत्येक ग्रह का वर्तमान अतिवर्ती काल (महादशा/अंतर्दशा), और प्रश्न से जुड़े भाव। इससे: अवधियों का पैटर्न, आगे आने वाली कठिन अवधियां और उनका कारण, अधिक खुली अवधियां, और यह कि पूछे जाने वाले परिणाम को क्या उत्पन्न करता है।',
            '',
            '<strong>शामिल नहीं (और जो ऐसा दावा करे वह ज्योतिष नहीं कर रहा):</strong>',
            '• यह मृत्यु की तिथि नहीं बताता',
            '• यह नहीं बताता कि दूसरा व्यक्ति क्या निर्णय लेगा',
            '• इसे कुछ विशेष कहने के लिए नहीं मोड़ा जा सकता',
            '• यह चिकित्सकीय, कानूनी, या वित्तीय सलाह का विकल्प नहीं बनता',
            '',
            '<strong>उतना ही महत्वपूर्ण:</strong> ईमानदारी से पढ़ी गई कुंडली कभी-कभी यह भी कहती है कि प्रश्न ज्योतिषीय नहीं है — जो इस पेशे के चिकित्सक आमतौर पर स्वीकार करने से कम बात है। यदि चार्ट कुछ प्रासंगिक नहीं संकेत देता, तो यही बताया जाता है।',
          ],
        },
        {
          h2: 'लागत और आगे क्या — पारदर्शी, कोई पैकेज नहीं',
          p: [
            '<strong>पहला परामर्श: निःशुल्क।</strong> यह वास्तविक परामर्श है: चार्ट पढ़ा जाता है, प्रश्न का उत्तर दिया जाता है, और आपको बताया जाता है कि पठन क्या संकेत करता है।',
            'यदि उपाय संकेतित हो: इसे पूरी तरह बताया जाता है और कुछ भी करने से पहले <strong>निश्चित राशि</strong> बताई जाती है। यदि कोई संकेत नहीं हो, तो यही बताया जाता है — और आगे खरीदने को कुछ नहीं है।',
            'कोई पैकेज नहीं, कोई वार्षिक सदस्यता नहीं, पहले से बेचा गया कोई रिपोर्ट नहीं, और न कोई फॉलो-अप कॉल जो नया समस्या पेश करे। एकमात्र आवर्ती लागत वह उपाय होगा जिसे आपने स्वीकार किया हो, और अगला परामर्श एक अलग बातचीत है।',
          ],
        },
        {
          h2: 'विवाह अनुकूलता — क्यों दोनों कुंडलियां गैर-परक्राम्य हैं',
          p: [
            'अनुकूलता **दो चार्ट के बीच संबंध** का गुण है — एक पर लागू चेकलिस्ट नहीं। केवल एक पढ़ने से अधूरा उत्तर मिलता है क्योंकि:',
            '• प्रत्येक चार्ट का सप्तम भाव दूसरे के ग्रहों के साथ परस्पर क्रिया करता है',
            '• नवांश (D-9) अनुकूलता गहरे कर्मिक बंधन को प्रकट करती है',
            '• महादशा/अंतर्दशा का परस्पर खेल दिखाता है कि संबंध कब परखा या समर्थित होगा',
            '• मांगलिक दोष, नाड़ी दोष, भकूट दोष — सभी दोनों चार्ट मांगते हैं',
            '',
            'दोनों की जन्म तिथियां लाएं। यदि एक साथी का समय अज्ञात है, तो बताएं — पठन कुछ बिंदुओं पर मजबूत और कुछ पर हल्का होगा, और यह ईमानदारी से बताया जाएगा।',
          ],
        },
        {
          h2: 'व्यापार और करियर समय — चार्ट से मुहूर्त',
          p: [
            'व्यापार लॉन्च, पंजीकरण, फंडिंग राउंड, प्रमुख नियुक्तियां, या संपत्ति खरीद के लिए: चार्ट **अवसर और बाधा की अवधियों** के लिए पढ़ा जाता है। सटीक मुहूर्त के लिए पंचांग देखा जाता है। यह आपके चार्ट के आधार पर एक निर्धारण का निर्णय है — अनुष्ठान नहीं। अक्सर परामर्श का सबसे कम खर्चीला और सबसे व्यावहारिक हिस्सा।',
          ],
        },
        {
          h2: 'खतरे के संकेत — एक वास्तविक ज्योतिषी कभी नहीं करेगा',
          p: [
            '❌ "केवल अच्छी खबर" का वादा या वह बताना जो आप सुनना चाहते हैं',
            '❌ विशिष्ट परिणाम की गारंटी (X तारीख तक विवाह, Y महीनों में नौकरी)',
            '❌ चार्ट को प्रश्न के सामने पढ़े बिना "उपाय" बेचना',
            '❌ ज्योतिष के माध्यम से दूसरे व्यक्ति के निर्णय बदलने का दावा',
            '❌ "सिल्वर/गोल्ड/प्लेटिनम" स्तरों में पठन पैक करना',
            '❌ भय का उपयोग: "शनि तुम्हें नष्ट कर देगा," "राहु तुम्हारा भाग्य खा रहा है"',
            '',
            '✅ <strong>हरे झंडे (जो दीपक तांत्रिक करते हैं):</strong> निःशुल्क पहला पठन, सीमाओं के बारे में ईमानदार, विवाह के लिए दोनों चार्ट पढ़ता है, बताता है कि चार्ट क्या *नहीं* कर सकता, उपाय के लिए निश्चित शुल्क, सीधा फोन +91 9706801250。',
          ],
        },
      ],
      faqs: [
        {
          q: 'यदि मुझे अपना जन्म समय पता नहीं है तो?',
          a: 'अनुमानित समय उपयोगी है पर पठन को अनुमानित ही माना जाना चाहिए, और यह बताना बेहतर है कि सुविधा के लिए कोई समय गढ़ना। कुंडली की कुछ विशेषताएं एक घंटे में स्थिर रहती हैं और कुछ नहीं, इसलिए पठन कुछ बिंदुओं पर मजबूत और कुछ पर हल्का होगा。',
        },
        {
          q: 'क्या आप विवाह अनुकूलता के लिए दोनों कुंडलियां पढ़ते हैं?',
          a: 'हां, और दोनों आवश्यक हैं। अनुकूलता दो चार्ट के बीच के संबंध का गुण है, एक पर लागू नियमों की सूची नहीं, इसलिए केवल एक कुंडली पढ़ना अधूरा उत्तर देता है। दोनों की जन्म तिथियां लाएं।',
        },
        {
          q: 'क्या आप वही बताएंगे जो मैं सुनना चाहता हूं?',
          a: 'नहीं। यदि चार्ट कठिन अवधि दर्शाता है, तो कारण सहित वही बताया जाएगा। केवल उसी की पुष्टि करने वाला पठन किसी काम का नहीं है — और ग्राहक यही बचाने के पैसे देते हैं।',
        },
        {
          q: 'कुंडली परामर्श की लागत कितनी है?',
          a: 'पहला परामर्श निःशुल्क है और इसमें पठन और ईमानदार उत्तर शामिल है। यदि उपाय संकेतित हो, तो कुछ भी करने से पहले निश्चित राशि बताई जाती है। कोई पैकेज नहीं, कोई सदस्यता नहीं।',
        },
        {
          q: 'क्या आप पठन ऑनलाइन/दूरस्थ रूप से कर सकते हैं?',
          a: 'हां। पहला परामर्श फोन/व्हाट्सएप पर +91 9706801250 पर होता है। जन्म विवरण साझा किए जाते हैं, चार्ट पढ़ा जाता है, और उत्तर दिया जाता है। यात्रा की आवश्यकता नहीं। कई ग्राहक भारत के बाहर हैं।',
        },
        {
          q: 'सामान्य कुंडली और आपके पठन में क्या अंतर है?',
          a: 'सामान्य कुंडली आपकी राशि का वर्णन करती है। प्रश्न-आधारित पठन आपके विशिष्ट प्रश्न का उत्तर आपके चार्ट का उपयोग करके देता है — विवाह समय, व्यापार लॉन्च, संपत्ति निर्णय, निःसंतानता, करियर परिवर्तन। केवल प्रासंगिक भागों पर चर्चा होती है।',
        },
        {
          q: 'क्या आप रत्न, यंत्र, या पैकेज बेचते हैं?',
          a: 'नहीं। यदि उपाय संकेतित हो (मंत्र, पूजा, मुहूर्त), तो इसे बताया जाता है और एक निश्चित राशि के रूप में उद्धृत किया जाता है। कोई उत्पाद नहीं बेचा जाता, कोई पैकेज नहीं, कोई अपसेल नहीं。',
        },
      ],
      testimonial: null,
    },
  },
];

module.exports = SERVICES_EXT;
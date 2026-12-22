// content/core.js
// Homepage, About, Services hub, Contact and Verify. English + Hindi are real
// static bodies rendered from these objects. All facts come from site.js or
// established practice details; no outcome promises or invented credentials.

const CORE = {
  home: {
    slug: '',
    file: 'index',
    kind: 'home',
    priority: '1.0',
    changefreq: 'weekly',
    hasHi: true,
    datePublished: '2024-04-01',
    dateModified: '2026-12-20',

    title: 'Deepak Tantrik | Mayong & Kamakhya Tradition, Assam',
    desc: 'Consult Deepak Tantrik, a traditional practitioner from Mayong serving Kamakhya and Guwahati, Assam. Direct phone or WhatsApp: +91 9706801250.',
    keywords: [
      'traditional practitioner assam',
      'mayong tantrik',
      'kamakhya tantrik',
      'assam tantrik guidance',
      'deepak tantrik',
      'mayong ashram',
      'kamakhya temple tradition',
    ],
    h1: 'Traditional Mayong &amp; Kamakhya Practitioner in Assam',
    sub: 'A seven-generation Mayong family lineage and initiation at Kamakhya Temple, offering calm guidance by phone or in person.',
    about: {
      h2: 'Born in Mayong, Initiated at Kamakhya',
      p: [
        `Deepak Tantrik was born in Mayong, Assam, into a family that has practised tantra for seven generations. He trained there in the family tradition and later received initiation at Kamakhya Temple in Guwahati. He practises at his Mayong Ashram in Morigaon district and at an office on Kamakhya Temple Road in Guwahati.`,
        `His work is grounded in listening first. People come with relationship difficulties, family conflict, business uncertainty, a long run of misfortune or questions about their birth chart. Not every problem has a spiritual cause, and he will say so. Where a traditional remedy is appropriate, it is explained in full before anything begins.`,
      ],
      linkText: 'Read about the lineage, training and practice',
    },
    cards: [
      { slug: 'love-problem-solution-kamakhya', icon: 'heart' },
      { slug: 'husband-wife-dispute-mayong', icon: 'users' },
      { slug: 'black-magic-removal-kamakhya', icon: 'shield' },
      { slug: 'vashikaran-specialist-mayong', icon: 'check' },
      { slug: 'kundli-consultation', icon: 'star' },
    ],
    narrative: [
      {
        h2: 'A Practice Rooted in Two Places',
        p: [
          `Mayong, in Morigaon district, is where the family lineage lives. Deepak Tantrik grew up there, learned the family rituals and astrology, and still works from the ashram. Kamakhya Temple on Nilachal Hill in Guwahati is where he received initiation. The temple office keeps his practice connected to the Shakti tradition of the region.`,
          `Clients can consult at either place, and the choice is made during the assessment. Some matters belong to the family lineage in Mayong; others are better suited to the Kamakhya setting. You will be told which location makes sense before you travel, and you never need to visit both.`,
        ],
      },
      {
        h2: 'What to Expect From a First Conversation',
        p: [
          `The first consultation is free and carries no obligation. It begins with your situation in your own words: what changed, when it began and what has already been tried. If birth details are relevant, he may look at your chart. The aim is to understand the situation before suggesting anything.`,
          `If a remedy is not appropriate, you will be told plainly, including when the useful next step is medical care, legal advice, counselling or a family conversation. If a remedy is appropriate, its nature, location and fixed fee are explained before you agree. Call or WhatsApp +91 9706801250 to begin.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Who is Deepak Tantrik?',
        a: 'He is a traditional practitioner from Mayong, Assam, born into a family tantra lineage of seven generations and initiated at Kamakhya Temple in Guwahati. He has more than 25 years of practice.',
      },
      {
        q: 'Where can I meet him?',
        a: 'At the Mayong Ashram in Morigaon district, pin 782411, or at the Kamakhya Temple Road office in Malakhuwa, Guwahati, pin 781010. Calling before travelling is recommended.',
      },
      {
        q: 'Is the first consultation free?',
        a: 'Yes. The first conversation by phone, WhatsApp or in person is free and carries no obligation. Fees for a specific remedy are explained in advance.',
      },
      {
        q: 'Can a ritual force someone to change their feelings?',
        a: 'No. Deepak Tantrik does not offer control over another person. Traditional practice can support calm and clarity, but it cannot override someone else’s will.',
      },
      {
        q: 'Can I consult from outside Assam?',
        a: 'Yes. The first conversation can be by phone or WhatsApp on +91 9706801250. If a remedy is later agreed, it can be performed at the appropriate location on your behalf.',
      },
      {
        q: 'Does he promise fixed results?',
        a: 'No. No honest practitioner can promise a fixed outcome. What is offered is an honest assessment, a clear explanation of any remedy and its limits, and a fixed fee agreed in advance.',
      },
    ],
    hi: {
      title: 'दीपक तांत्रिक | मायोंग एवं कामाख्या परंपरा, असम',
      desc: 'मायोंग और कामाख्या परंपरा के पारंपरिक तांत्रिक दीपक तांत्रिक, गुवाहाटी एवं मायोंग (असम)। सीधे कॉल या व्हाट्सएप: +91 9706801250।',
      keywords: [
        'असम के पारंपरिक तांत्रिक',
        'मायोंग तांत्रिक',
        'कामाख्या तांत्रिक',
        'दीपक तांत्रिक',
        'मायोंग आश्रम',
        'कामाख्या परंपरा',
      ],
      h1: 'मायोंग और कामाख्या परंपरा के पारंपरिक तांत्रिक, असम',
      sub: 'मायोंग की सात पीढ़ियों की पारिवारिक परंपरा और कामाख्या मंदिर में दीक्षा, फोन या व्यक्तिगत रूप से शांत मार्गदर्शन।',
      about: {
        h2: 'मायोंग में जन्म, कामाख्या में दीक्षा',
        p: [
          `दीपक तांत्रिक का जन्म मायोंग, असम में एक ऐसे परिवार में हुआ जो सात पीढ़ियों से तंत्र का अभ्यास करता है। उन्होंने वहीं पारिवारिक परंपरा में प्रशिक्षण लिया और बाद में गुवाहाटी के कामाख्या मंदिर में दीक्षा प्राप्त की। वे मोरिगांव जिले के मायोंग आश्रम और गुवाहाटी में कामाख्या मंदिर मार्ग पर एक कार्यालय से अभ्यास करते हैं।`,
          `उनका काम सबसे पहले सुनने से शुरू होता है। लोग रिश्तों की कठिनाई, पारिवारिक टकराव, व्यापार की अनिश्चितता, लंबे समय से चल रहे बुरे दौर या जन्म कुंडली के सवाल लेकर आते हैं। हर समस्या का कारण आध्यात्मिक नहीं होता और वे यह साफ कहते हैं। जहां पारंपरिक उपाय उपयुक्त हो, वहां कुछ भी शुरू होने से पहले उसकी पूरी जानकारी दी जाती है।`,
        ],
        linkText: 'वंश, प्रशिक्षण और अभ्यास के बारे में पढ़ें',
      },
      narrative: [
        {
          h2: 'दो स्थानों में बटा एक अभ्यास',
          p: [
            `मोरिगांव जिले का मायोंग वह स्थान है जहां पारिवारिक वंश की जड़ें हैं। दीपक तांत्रिक वहीं पले-बढ़े, पारिवारिक अनुष्ठान और ज्योतिष सीखा और आज भी आश्रम से काम करते हैं। गुवाहाटी में नीलाचल पहाड़ी का कामाख्या मंदिर वह स्थान है जहां उन्हें दीक्षा मिली। मंदिर कार्यालय उनके अभ्यास को क्षेत्र की शक्ति परंपरा से जोड़े रखता है।`,
            `लोग दोनों स्थानों पर परामर्श ले सकते हैं और स्थान का चुनाव आकलन के दौरान होता है। कुछ मामले मायोंग के पारिवारिक वंश से जुड़े होते हैं, कुछ के लिए कामाख्या का स्थान अधिक उपयुक्त होता है। यात्रा से पहले आपको बता दिया जाएगा कि कौन सा स्थान उचित है, और आपको दोनों जगह जाने की जरूरत नहीं होगी।`,
          ],
        },
        {
          h2: 'पहली बातचीत में क्या अपेक्षा करें',
          p: [
            `पहला परामर्श निःशुल्क है और कोई बाध्यता नहीं रखता। शुरुआत आपकी स्थिति को आपके शब्दों में सुनने से होती है: क्या बदला, कब से और अब तक क्या आजमाया गया। यदि जन्म विवरण प्रासंगिक हो तो वे कुंडली देख सकते हैं। उद्देश्य कुछ सुझाने से पहले स्थिति को समझना है।`,
            `यदि उपाय उपयुक्त नहीं है तो साफ बताया जाएगा, जिसमें यह भी शामिल है कि अगला सही कदम डॉक्टर, वकील, काउंसलर या पारिवारिक बातचीत है। यदि उपाय उपयुक्त है, तो उसका स्वरूप, स्थान और तय शुल्क आपकी सहमति से पहले समझाया जाता है। शुरुआत के लिए +91 9706801250 पर कॉल या व्हाट्सएप करें।`,
          ],
        },
      ],
      faqs: [
        {
          q: 'दीपक तांत्रिक कौन हैं?',
          a: 'वे मायोंग, असम के पारंपरिक तांत्रिक हैं, जिनका जन्म सात पीढ़ियों की पारिवारिक तंत्र परंपरा में हुआ और जिन्होंने गुवाहाटी के कामाख्या मंदिर में दीक्षा ली। उन्हें 25+ वर्षों का अभ्यास है।',
        },
        {
          q: 'उनसे कहां मिला जा सकता है?',
          a: 'मोरिगांव जिले के मायोंग आश्रम, पिन 782411 में, या मलाखुवा, गुवाहाटी के कामाख्या मंदिर मार्ग कार्यालय, पिन 781010 में। यात्रा से पहले कॉल करना बेहतर है।',
        },
        {
          q: 'क्या पहला परामर्श निःशुल्क है?',
          a: 'हां। फोन, व्हाट्सएप या सामने की पहली बातचीत निःशुल्क है और कोई बाध्यता नहीं रखती। किसी विशिष्ट उपाय का शुल्क पहले बता दिया जाता है।',
        },
        {
          q: 'क्या कोई अनुष्ठान किसी की भावना बदल सकता है?',
          a: 'नहीं। दीपक तांत्रिक किसी दूसरे व्यक्ति पर नियंत्रण नहीं देते। पारंपरिक अभ्यास शांति और स्पष्टता में सहारा दे सकता है, किसी की इच्छा को पलट नहीं सकता।',
        },
        {
          q: 'क्या असम के बाहर से परामर्श संभव है?',
          a: 'हां। पहली बातचीत +91 9706801250 पर फोन या व्हाट्सएप से हो सकती है। बाद में उपाय तय होने पर वह उपयुक्त स्थान पर आपकी ओर से किया जा सकता है।',
        },
        {
          q: 'क्या वे निश्चित परिणाम का वादा करते हैं?',
          a: 'नहीं। कोई ईमानदार तांत्रिक निश्चित परिणाम का वादा नहीं कर सकता। जो मिलता है वह ईमानदार आकलन, उपाय और उसकी सीमाओं की स्पष्ट व्याख्या और पहले से तय शुल्क है।',
        },
      ],
    },
  },

  about: {
    slug: 'about',
    file: 'about',
    kind: 'default',
    priority: '0.85',
    changefreq: 'monthly',
    hasHi: true,
    datePublished: '2024-04-05',
    dateModified: '2026-12-20',

    title: 'About Deepak Tantrik: Mayong Lineage & Kamakhya Diksha',
    desc: 'About Deepak Tantrik: a seven-generation Mayong lineage, initiation at Kamakhya Temple and 25+ years of practice. Call or WhatsApp +91 9706801250.',
    keywords: [
      'about deepak tantrik',
      'deepak tantrik biography',
      'mayong tantra lineage',
      'kamakhya diksha',
      'deepak tantrik practice',
      'assam tantrik lineage',
    ],
    h1: 'About Deepak Tantrik',
    sub: 'A traditional practitioner from Mayong, initiated at Kamakhya Temple, with a practice built on careful assessment rather than dramatic promises.',
    lead: {
      h2: 'Lineage, Training and Daily Practice',
      p: [
        `Deepak Tantrik was born in Mayong, a village area in Morigaon district, Assam, known in regional folklore for its long association with tantra. His family has practised the tradition for seven generations. He grew up within that practice, learning mantra, ritual and astrology from the family elders before moving to Guwahati.`,
        `In Guwahati he received initiation at Kamakhya Temple on Nilachal Hill. That initiation connects his Mayong family practice to the Shakti tradition of Kamakhya. He now works from the Mayong Ashram in Morigaon, pin 782411, and from an office on Kamakhya Temple Road, Malakhuwa, Guwahati, pin 781010. He has practised for more than 25 years.`,
        `His approach is deliberately plain. A consultation is a conversation about what is happening in your life, not a performance. If a situation needs a doctor, a lawyer, a counsellor or a practical family conversation, he will say so. If a traditional remedy is appropriate, he explains what it is, where it will be done, how long it may take and what it costs before you decide.`,
      ],
    },
    deep: [
      {
        h2: 'The Mayong Family Lineage',
        p: [
          `Mayong's reputation rests on an oral tradition passed through families rather than on a single temple or scripture. Different families preserved different rituals: prayers for protection, rites for household peace, methods for reading a difficult period and practices for recovering from conflict. Deepak Tantrik's training comes from one such family line, which he describes simply as a working tradition rather than a collection of spectacular powers.`,
          `The lineage is seven generations deep. That does not mean every story told about Mayong is literally true. It means there is a continuous family practice, with elders who taught it and a place where it is still carried on. Visitors who want to understand the background can read the article on the history of Mayong, which separates folklore from what can reasonably be said about the tradition.`,
        ],
      },
      {
        h2: 'Initiation at Kamakhya Temple',
        p: [
          `Kamakhya Temple is one of the most important Shakti sites in India, associated with the Goddess Kamakhya and with the tantric traditions of Assam. For Deepak Tantrik, initiation there was a formal step within his training, not a title he gave himself. It connects his Mayong roots to the temple tradition of Guwahati and shapes the way he works with people who come with questions about protection, relationships and timing.`,
          `He does not claim to be the only authentic practitioner in the region or to have special powers over other people's lives. What he can point to is a specific lineage, a long period of practice, two physical addresses and one direct phone number. Those details are published so that anyone can check them before making a decision.`,
        ],
      },
      {
        h2: 'What the Practice Does and Does Not Do',
        p: [
          `The practice addresses situations such as relationship strain, family dispute, business uncertainty, delayed marriage, a feeling of persistent negativity and questions about a birth chart. In each case the first step is assessment. Some problems have ordinary causes. A financial difficulty may need a plan, an illness may need a doctor, and a conflict may need mediation. Saying that is part of honest guidance.`,
          `Where a traditional remedy is appropriate, it may involve prayer, a protective ritual, mantra recitation or a family observance at Mayong Ashram or the Kamakhya office. Deepak Tantrik does not perform rituals to harm, bind or control another person, and he declines requests for revenge or manipulation. The first consultation is free, and you will never be pressed to accept a remedy.`,
        ],
      },
      {
        h2: 'Staying in Touch',
        p: [
          `Consultations can be by phone, WhatsApp or in person. The same number, +91 9706801250, reaches Deepak Tantrik directly and is the only contact number published on this site. Email is deepaktantrik@assamtantrik.co. If you plan to visit the Mayong Ashram or the Guwahati office, call ahead so that the time and place can be confirmed.`,
          `The first conversation is confidential and free. Bring a plain account of what has happened and, where relevant, your date, time and place of birth. You do not need to prepare a speech or bring anything special. The aim is simply to understand whether the tradition has something useful to offer your situation.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How long has Deepak Tantrik been practising?',
        a: 'More than 25 years. He was trained within his family lineage in Mayong from a young age and later received initiation at Kamakhya Temple in Guwahati.',
      },
      {
        q: 'What does seven-generation lineage mean?',
        a: 'It means his family has carried the tantra practice in Mayong for seven generations. The tradition is passed down through training and family observance rather than through a public institution.',
      },
      {
        q: 'Where does he practise?',
        a: 'At the Mayong Ashram in Morigaon district, pin 782411, and at an office on Kamakhya Temple Road, Malakhuwa, Guwahati, pin 781010. The first conversation can also be by phone or WhatsApp.',
      },
      {
        q: 'Does he promise specific results?',
        a: 'No. He offers an honest assessment and, where appropriate, a traditional remedy with a clear explanation of its limits and a fixed fee agreed in advance.',
      },
      {
        q: 'Can I verify his identity?',
        a: 'Yes. The contact number +91 9706801250 and both addresses are consistent across the site. The verification page explains the checks you can make before paying anyone.',
      },
    ],
    related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya'],
    hi: {
      title: 'मायोंग वंश और कामाख्या दीक्षा: दीपक तांत्रिक का परिचय',
      desc: 'दीपक तांत्रिक का परिचय: मायोंग की सात पीढ़ियों की परंपरा, कामाख्या मंदिर में दीक्षा और 25+ वर्षों का अभ्यास। +91 9706801250 पर कॉल करें।',
      keywords: [
        'मायोंग वंश और कामाख्या दीक्षा',
        'मायोंग तंत्र परंपरा',
        'कामाख्या दीक्षा',
        'दीपक तांत्रिक अभ्यास',
        'असम तांत्रिक परंपरा',
        'मायोंग पारिवारिक वंश',
      ],
      h1: 'मायोंग वंश और कामाख्या दीक्षा: दीपक तांत्रिक का परिचय',
      sub: 'मायोंग के पारंपरिक तांत्रिक, कामाख्या मंदिर में दीक्षित, जिनका अभ्यास नाटकीय वादों की जगह सावधान आकलन पर टिका है।',
      lead: {
        h2: 'वंश, प्रशिक्षण और दैनिक अभ्यास',
        p: [
          `दीपक तांत्रिक का जन्म मायोंग में हुआ, जो मोरिगांव जिले, असम का एक गांव क्षेत्र है और क्षेत्रीय लोक-परंपरा में तंत्र से जुड़े लंबे संबंध के लिए जाना जाता है। उनका परिवार सात पीढ़ियों से इस परंपरा का अभ्यास करता आया है। वे वहीं पले-बढ़े और परिवार के बुजुर्गों से मंत्र, अनुष्ठान और ज्योतिष सीखा, फिर गुवाहाटी आए।`,
          `गुवाहाटी में उन्होंने नीलाचल पहाड़ी के कामाख्या मंदिर में दीक्षा प्राप्त की। यह दीक्षा उनके मायोंग पारिवारिक अभ्यास को कामाख्या की शक्ति परंपरा से जोड़ती है। अब वे मोरिगांव जिले के मायोंग आश्रम, पिन 782411, और गुवाहाटी के कामाख्या मंदिर मार्ग, मलाखुवा, पिन 781010 पर एक कार्यालय से काम करते हैं। उन्हें 25+ वर्षों का अभ्यास है।`,
          `उनका तरीका जानबूझकर सीधा है। परामर्श आपके जीवन में क्या हो रहा है इस पर बातचीत है, कोई प्रदर्शन नहीं। यदि स्थिति के लिए डॉक्टर, वकील, काउंसलर या परिवार में सीधी बातचीत जरूरी है, तो वे साफ कहेंगे। यदि पारंपरिक उपाय उपयुक्त है, तो कुछ तय करने से पहले वे बताएंगे कि वह क्या है, कहां होगा, कितना समय लग सकता है और शुल्क क्या है।`,
        ],
      },
      deep: [
        {
          h2: 'मायोंग पारिवारिक वंश',
          p: [
            `मायोंग की पहचान किसी एक मंदिर या ग्रंथ से अधिक परिवारों में चली आ रही मौखिक परंपरा से बनी है। अलग-अलग परिवारों ने अलग विधियां सहेजीं: सुरक्षा की प्रार्थना, घर की शांति के अनुष्ठान, कठिन समय को पढ़ने के तरीके और टकराव से उबरने के अभ्यास। दीपक तांत्रिक का प्रशिक्षण ऐसी ही एक पारिवारिक धारा से आता है, जिसे वे चमत्कारी शक्तियों के संग्रह की जगह एक व्यावहारिक परंपरा कहते हैं।`,
            `यह वंश सात पीढ़ियों का है। इसका अर्थ यह नहीं कि मायोंग की हर कथा अक्षरशः सच है। इसका अर्थ है कि एक सतत पारिवारिक अभ्यास है, ऐसे बुजुर्ग जिन्होंने उसे सिखाया और एक स्थान जहां वह आज भी जारी है। जो लोग पृष्ठभूमि समझना चाहते हैं वे मायोंग के इतिहास वाला लेख पढ़ सकते हैं, जो लोक-कथाओं और परंपरा के बारे में जिम्मेदारी से कही जा सकने वाली बातों में अंतर करता है।`,
          ],
        },
        {
          h2: 'कामाख्या मंदिर में दीक्षा',
          p: [
            `कामाख्या मंदिर भारत के प्रमुख शक्ति स्थलों में है, जो देवी कामाख्या और असम की तांत्रिक परंपराओं से जुड़ा है। दीपक तांत्रिक के लिए वहां दीक्षा उनके प्रशिक्षण का औपचारिक चरण था, कोई स्वयं दिया हुआ शीर्षक नहीं। यह उनकी मायोंग जड़ों को गुवाहाटी की मंदिर परंपरा से जोड़ता है और उन लोगों के लिए उनके काम का ढंग तय करता है जो सुरक्षा, रिश्तों और समय के सवाल लेकर आते हैं।`,
            `वे यह दावा नहीं करते कि इस क्षेत्र में केवल वही असली तांत्रिक हैं या उनके पास दूसरों के जीवन पर विशेष शक्ति है। वे जो बता सकते हैं वह है एक स्पष्ट वंश, लंबा अभ्यास, दो भौतिक पते और एक सीधा फोन नंबर। ये विवरण इसलिए प्रकाशित हैं ताकि कोई भी निर्णय लेने से पहले उन्हें जांच सके।`,
          ],
        },
        {
          h2: 'अभ्यास क्या करता है और क्या नहीं',
          p: [
            `यह अभ्यास रिश्तों के तनाव, पारिवारिक विवाद, व्यापार की अनिश्चितता, विवाह में देरी, लगातार नकारात्मकता के एहसास और जन्म कुंडली के सवालों से जुड़ी स्थितियों को देखता है। हर मामले में पहला कदम आकलन है। कुछ समस्याओं का कारण सामान्य होता है। आर्थिक कठिनाई के लिए योजना, बीमारी के लिए डॉक्टर और टकराव के लिए मध्यस्थता की जरूरत हो सकती है। यह कहना ईमानदार मार्गदर्शन का हिस्सा है।`,
            `जहां पारंपरिक उपाय उपयुक्त होता है, वहां प्रार्थना, सुरक्षा अनुष्ठान, मंत्र पाठ या मायोंग आश्रम अथवा कामाख्या कार्यालय में पारिवारिक विधि हो सकती है। दीपक तांत्रिक किसी को नुकसान पहुंचाने, बांधने या नियंत्रित करने वाला अनुष्ठान नहीं करते और बदले या वश में करने की मांग अस्वीकार करते हैं। पहला परामर्श निःशुल्क है और आप पर उपाय स्वीकारने का दबाव कभी नहीं डाला जाएगा।`,
          ],
        },
        {
          h2: 'संपर्क में रहना',
          p: [
            `परामर्श फोन, व्हाट्सएप या सामने हो सकता है। +91 9706801250 सीधे दीपक तांत्रिक तक पहुंचता है और इस साइट पर प्रकाशित एकमात्र संपर्क नंबर है। ईमेल deepaktantrik@assamtantrik.co है। यदि आप मायोंग आश्रम या गुवाहाटी कार्यालय आना चाहते हैं तो पहले कॉल करें ताकि समय और स्थान की पुष्टि हो सके।`,
            `पहली बातचीत गोपनीय और निःशुल्क है। जो हुआ उसका सीधा विवरण और जरूरत हो तो जन्म तिथि, समय और स्थान साथ रखें। कोई भाषण तैयार करने या विशेष चीज लाने की जरूरत नहीं। उद्देश्य केवल यह समझना है कि परंपरा आपकी स्थिति के लिए कुछ उपयोगी दे सकती है या नहीं।`,
          ],
        },
      ],
      faqs: [
        {
          q: 'दीपक तांत्रिक कितने समय से अभ्यास कर रहे हैं?',
          a: '25+ वर्षों से। उन्होंने मायोंग में अपने पारिवारिक वंश में कम उम्र से प्रशिक्षण लिया और बाद में गुवाहाटी के कामाख्या मंदिर में दीक्षा प्राप्त की।',
        },
        {
          q: 'सात पीढ़ियों के वंश का क्या अर्थ है?',
          a: 'इसका अर्थ है कि उनका परिवार सात पीढ़ियों से मायोंग में तंत्र अभ्यास करता आ रहा है। यह परंपरा किसी सार्वजनिक संस्था के बजाय प्रशिक्षण और पारिवारिक आचरण से चली आ रही है।',
        },
        {
          q: 'वे कहां अभ्यास करते हैं?',
          a: 'मोरिगांव जिले के मायोंग आश्रम, पिन 782411, और गुवाहाटी के कामाख्या मंदिर मार्ग, मलाखुवा, पिन 781010 स्थित कार्यालय में। पहली बातचीत फोन या व्हाट्सएप पर भी हो सकती है।',
        },
        {
          q: 'क्या वे निश्चित परिणाम का वादा करते हैं?',
          a: 'नहीं। वे ईमानदार आकलन और जहां उपयुक्त हो वहां पारंपरिक उपाय देते हैं, जिसकी सीमाएं साफ बताई जाती हैं और शुल्क पहले तय किया जाता है।',
        },
        {
          q: 'क्या मैं उनकी पहचान की पुष्टि कर सकता हूं?',
          a: 'हां। संपर्क नंबर +91 9706801250 और दोनों पते पूरी साइट पर एक ही हैं। पहचान पृष्ठ उन जांचों के बारे में बताता है जो किसी को भुगतान करने से पहले की जा सकती हैं।',
        },
      ],
      related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'real-tantrik-astrologer-assam', 'black-magic-removal-kamakhya'],
    },
  },

  servicesPage: {
    slug: 'services',
    file: 'services',
    kind: 'default',
    priority: '0.9',
    changefreq: 'monthly',
    hasHi: true,
    datePublished: '2024-04-08',
    dateModified: '2026-12-20',

    title: 'Tantrik Services in Assam | Kamakhya & Mayong Guidance',
    desc: 'Traditional guidance at Kamakhya and Mayong: relationships, family disputes, kala jadu assessment, vashikaran ethics and kundli. Call +91 9706801250.',
    keywords: [
      'tantrik services assam',
      'kamakhya tantrik services',
      'mayong tantrik services',
      'assam temple services',
      'deepak tantrik services',
      'assam puja services',
    ],
    h1: 'Tantrik Services at Kamakhya &amp; Mayong',
    sub: 'A small set of focused services, each with its own page, its own limits and one direct phone number.',
    order: [
      'love-problem-solution-kamakhya',
      'husband-wife-dispute-mayong',
      'black-magic-removal-kamakhya',
      'vashikaran-specialist-mayong',
      'kundli-consultation',
    ],
    deep: [
      {
        h2: 'How to Choose the Right Service',
        p: [
          `It is common to arrive unsure which service applies. A relationship problem may really be a family dispute, and a run of bad luck may turn out to have a practical cause. You do not need to diagnose yourself before calling. Describe what has been happening in ordinary language, and the first conversation will help identify whether any of the services below is relevant.`,
          `Each service page explains the scope, the process and the limits in more detail. Read the page that seems closest to your situation, but do not feel bound by it. The assessment is free and there is no pressure to book a remedy.`,
        ],
      },
      {
        h2: 'A Shared Way of Working',
        p: [
          `Every service follows the same basic discipline. First, listen and assess. Second, explain whether a traditional response is appropriate at all. Third, if a remedy is agreed, state what will be done, whether it happens at the Kamakhya Temple Road office in Guwahati or the Mayong Ashram in Morigaon, how long it may take and the fixed fee.`,
          `The practice is protective and reconciliatory. Deepak Tantrik does not perform rituals meant to harm anyone, does not offer control over another person and does not use fear to sell a remedy. Where a doctor, lawyer or counsellor is needed, that will be said plainly.`,
        ],
      },
      {
        h2: 'Two Locations, One Contact Number',
        p: [
          `Some matters suit the Mayong family lineage and the quiet of the ashram in Morigaon. Others fit the Kamakhya Temple setting in Guwahati. You will be told which location is recommended and why, and most people only need one of them. If you cannot travel, the first conversation and later confirmation can be handled by phone or WhatsApp.`,
          `The number is +91 9706801250. It reaches Deepak Tantrik directly, and it is the same number for every service on this page. There are no agents, call centres or separate booking lines.`,
        ],
      },
      {
        h2: 'What Happens After the First Call',
        p: [
          `If the first conversation points to a particular service, the next step is usually a closer look at dates, events and what has already been tried. You may be asked to bring birth details for a kundli reading, or to describe how a dispute began for a family consultation. Nothing is performed during that first call.`,
          `If the matter is urgent because of safety, health or a legal deadline, say so at the start. The appropriate response may be to direct you to a doctor, lawyer, counsellor or support service before any traditional work is considered.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to know which service I need?',
        a: 'No. Describe your situation in your own words and the free first conversation will help identify whether any traditional service is appropriate.',
      },
      {
        q: 'Are the services performed in person only?',
        a: 'No. The first consultation can be by phone or WhatsApp. If a remedy is agreed, it is performed at the Kamakhya office or Mayong Ashram, and confirmation can be sent to you.',
      },
      {
        q: 'Is there a common fee for all services?',
        a: 'No. Each situation is different. If a specific remedy is assessed as appropriate, its fixed fee is explained before any work begins, and the first consultation is free.',
      },
      {
        q: 'Do you offer rituals to control someone?',
        a: 'No. Deepak Tantrik does not offer rituals to control or bind another person. Requests to influence an unwilling person are declined.',
      },
      {
        q: 'Where can I read the limits of each service?',
        a: 'Each service page has a section on ordinary causes and honest limits. The verification page also explains how to assess any practitioner before paying.',
      },
    ],
    related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'contact', 'verify'],
    hi: {
      title: 'असम में तांत्रिक सेवाएं | कामाख्या और मायोंग मार्गदर्शन',
      desc: 'कामाख्या और मायोंग में पारंपरिक मार्गदर्शन: रिश्ते, पारिवारिक विवाद, काला जादू आकलन, वशीकरण की सीमाएं और कुंडली। +91 9706801250।',
      keywords: [
        'तांत्रिक सेवाएं असम',
        'कामाख्या तांत्रिक सेवाएं',
        'मायोंग तांत्रिक सेवाएं',
        'पारंपरिक मार्गदर्शन असम',
        'दीपक तांत्रिक सेवाएं',
        'असम आध्यात्मिक परामर्श',
      ],
      h1: 'कामाख्या और मायोंग में तांत्रिक सेवाएं',
      sub: 'कुछ चुनी हुई सेवाएं, हर एक का अपना पृष्ठ, अपनी सीमाएं और एक सीधा फोन नंबर।',
      deep: [
        {
          h2: 'सही सेवा कैसे चुनें',
          p: [
            `अक्सर लोग यह तय नहीं कर पाते कि उनकी स्थिति किस सेवा में आती है। रिश्ते की समस्या वास्तव में पारिवारिक विवाद हो सकती है, और बुरे दौर का कारण व्यावहारिक भी हो सकता है। कॉल करने से पहले खुद से निदान करने की जरूरत नहीं। सामान्य भाषा में बताएं कि क्या हो रहा है, पहली बातचीत यह समझने में मदद करेगी कि नीचे दी गई कोई सेवा प्रासंगिक है या नहीं।`,
            `हर सेवा पृष्ठ उसके दायरे, प्रक्रिया और सीमाओं को विस्तार से समझाता है। जो पृष्ठ आपकी स्थिति के सबसे करीब लगे उसे पढ़ें, लेकिन उससे बंधे रहने की जरूरत नहीं। आकलन निःशुल्क है और उपाय के लिए दबाव नहीं है।`,
          ],
        },
        {
          h2: 'काम करने का एक ही तरीका',
          p: [
            `हर सेवा में एक ही बुनियादी अनुशासन है। पहले सुनना और आकलन करना। दूसरा, यह बताना कि पारंपरिक उत्तर उपयुक्त है या नहीं। तीसरा, यदि उपाय तय हो तो यह बताना कि क्या किया जाएगा, वह गुवाहाटी के कामाख्या मंदिर मार्ग कार्यालय में होगा या मोरिगांव के मायोंग आश्रम में, कितना समय लग सकता है और तय शुल्क क्या है।`,
            `अभ्यास सुरक्षा और सामंजस्य का है। दीपक तांत्रिक किसी को नुकसान पहुंचाने वाला अनुष्ठान नहीं करते, किसी दूसरे पर नियंत्रण नहीं देते और भय से उपाय नहीं बेचते। जहां डॉक्टर, वकील या काउंसलर की जरूरत है, वहां यह साफ बताया जाता है।`,
          ],
        },
        {
          h2: 'दो स्थान, एक संपर्क नंबर',
          p: [
            `कुछ मामले मायोंग के पारिवारिक वंश और मोरिगांव के शांत आश्रम के अनुकूल होते हैं। कुछ गुवाहाटी के कामाख्या मंदिर के माहौल में बेहतर बैठते हैं। आपको बताया जाएगा कि कौन सा स्थान और क्यों उचित है, और अधिकांश लोगों को केवल एक ही जगह जाना होता है। यदि यात्रा संभव न हो तो पहली बातचीत और बाद की पुष्टि फोन या व्हाट्सएप पर हो सकती है।`,
            `नंबर है +91 9706801250। यह सीधे दीपक तांत्रिक तक पहुंचता है और इस पृष्ठ की हर सेवा के लिए यही नंबर है। कोई एजेंट, कॉल सेंटर या अलग बुकिंग लाइन नहीं है।`,
          ],
        },
        {
          h2: 'पहली बातचीत के बाद क्या होता है',
          p: [
            `यदि पहली बातचीत से किसी विशेष सेवा की ओर संकेत मिलता है, तो अगला कदम आमतौर पर तारीखों, घटनाओं और अब तक आजमाए गए उपायों को करीब से समझना होता है। कुंडली पठन के लिए आपसे जन्म विवरण मांगा जा सकता है, या पारिवारिक परामर्श के लिए यह बताने को कहा जा सकता है कि विवाद कैसे शुरू हुआ। पहली बातचीत में कुछ भी नहीं किया जाता।`,
            `यदि सुरक्षा, स्वास्थ्य या कानूनी समय-सीमा के कारण मामला तत्काल है, तो शुरुआत में ही बता दें। उचित उत्तर यह हो सकता है कि किसी पारंपरिक काम पर विचार करने से पहले आपको डॉक्टर, वकील, काउंसलर या सहायता सेवा की ओर भेजा जाए।`,
          ],
        },
      ],
      faqs: [
        {
          q: 'क्या मुझे पता होना चाहिए कि मुझे कौन सी सेवा चाहिए?',
          a: 'नहीं। अपनी स्थिति अपने शब्दों में बताएं और निःशुल्क पहली बातचीत यह समझने में मदद करेगी कि कोई पारंपरिक सेवा उपयुक्त है या नहीं।',
        },
        {
          q: 'क्या सेवाएं केवल सामने आकर की जाती हैं?',
          a: 'नहीं। पहला परामर्श फोन या व्हाट्सएप पर हो सकता है। उपाय तय होने पर वह कामाख्या कार्यालय या मायोंग आश्रम में किया जाता है और पुष्टि आपको भेजी जा सकती है।',
        },
        {
          q: 'क्या सभी सेवाओं का शुल्क एक जैसा है?',
          a: 'नहीं। हर स्थिति अलग होती है। यदि कोई विशिष्ट उपाय उपयुक्त माना जाए तो उसका तय शुल्क काम शुरू होने से पहले बताया जाता है, और पहली बातचीत निःशुल्क है।',
        },
        {
          q: 'क्या आप किसी को नियंत्रित करने वाले अनुष्ठान करते हैं?',
          a: 'नहीं। दीपक तांत्रिक किसी अन्य व्यक्ति को नियंत्रित या बांधने वाले अनुष्ठान नहीं करते। अनिच्छुक व्यक्ति को प्रभावित करने की मांग अस्वीकार की जाती है।',
        },
        {
          q: 'हर सेवा की सीमाएं कहां पढ़ सकता हूं?',
          a: 'हर सेवा पृष्ठ पर सामान्य कारणों और ईमानदार सीमाओं वाला भाग है। पहचान पृष्ठ यह भी बताता है कि किसी भी तांत्रिक को भुगतान करने से पहले क्या जांच करें।',
        },
      ],
      related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'contact', 'verify'],
    },
  },

  contact: {
    slug: 'contact',
    file: 'contact',
    kind: 'default',
    priority: '0.9',
    changefreq: 'monthly',
    hasHi: true,
    datePublished: '2024-04-10',
    dateModified: '2026-12-20',

    title: 'Kamakhya Tantrik Contact Number | Deepak Tantrik',
    desc: 'Reach Deepak Tantrik directly on +91 9706801250 by call or WhatsApp. Two addresses in Guwahati and Mayong, Assam. Send a prepared WhatsApp message.',
    keywords: [
      'kamakhya tantrik contact number',
      'deepak tantrik phone number',
      'mayong ashram contact',
      'contact deepak tantrik',
      'assam tantrik whatsapp',
      'kamakhya office address',
    ],
    h1: 'Contact Deepak Tantrik',
    sub: 'One direct number for calls and WhatsApp, two physical addresses, and a simple way to start a private conversation.',
    lead: {
      h2: 'How to Get in Touch',
      p: [
        `The only contact number for Deepak Tantrik is +91 9706801250. It works for ordinary calls and WhatsApp, and it reaches him directly. There is no call centre, booking agent or separate number for different services. You can also send email to deepaktantrik@assamtantrik.co.`,
        `If you are unsure what to say, keep it simple: your name, where you are calling from, what has been happening and how long it has been going on. You do not need to diagnose the problem or decide on a remedy. The first conversation is free and confidential, and it is used to assess whether traditional guidance is appropriate.`,
        `You can also use the short form on this page. It does not store your details on the website; it prepares a WhatsApp message in your browser so you can review it and send it yourself.`,
      ],
    },
    form: {
      title: 'Prepare a WhatsApp Message',
      name: 'Your name',
      phone: 'Phone number',
      select: 'What is this about?',
      desc: 'Briefly describe what is happening',
      btn: 'Open WhatsApp',
      note: 'Your message opens in WhatsApp for you to review before sending. Nothing is stored on this website.',
      invalidName: 'Please enter your name.',
      invalidPhone: 'Please enter a valid phone number with 10 to 15 digits.',
      invalidTopic: 'Please choose what this is about.',
      invalidMsg: 'Please briefly describe what is happening.',
    },
    deep: [
      {
        h2: 'Two Offices in Assam',
        p: [
          `The Kamakhya Temple Road office is at Malakhuwa, Guwahati, Assam, pin 781010, near Kamakhya Temple on Nilachal Hill. The Mayong Ashram is in Mayong, Morigaon district, Assam, pin 782411, roughly 80 kilometres from Guwahati. Both are ordinary working locations, not commercial reception centres.`,
          `If you plan to visit, call or WhatsApp first so that a time can be confirmed and you know which location suits your case. During the Ambubachi Mela in June, the temple area is unusually busy and travel is slower, so plan well ahead. You never need to visit both places for one matter.`,
        ],
      },
      {
        h2: 'What Happens When You Call',
        p: [
          `A first call is a conversation, not a sales pitch. Deepak Tantrik will ask what has happened, when it started, what you have already tried and whether any birth details are available. He may ask about health, family or work only to understand the context. You can decline to answer anything you are not comfortable sharing.`,
          `At the end of the conversation you should know whether a traditional remedy is appropriate, what it would involve, where it would take place and what it would cost. If the honest answer is that you need a doctor, lawyer, counsellor or a practical family step, that will be said. There is no obligation to continue.`,
        ],
      },
      {
        h2: 'Preparing for a Useful First Conversation',
        p: [
          `It helps to have a few facts nearby: your full name, a phone number where you can be reached, the town or country you are calling from and a short timeline of the problem. For marriage or relationship questions, birth details for both people are useful if the other person has agreed. For business questions, note what changed and when.`,
          `For health worries, bring the medical advice you have already received and do not stop treatment. For legal or financial disputes, speak to the appropriate professional as well. A traditional consultation works best alongside ordinary care, not instead of it.`,
        ],
      },
      {
        h2: 'Remote Consultation and Follow-Up',
        p: [
          `Many people consult from outside Assam or outside India. The first conversation is by phone or WhatsApp. If a remedy is agreed, it can be performed at the Kamakhya office or the Mayong Ashram on your behalf, with confirmation sent to you by message or email. You do not need to travel unless you wish to be present.`,
          `Fees for a remedy are fixed and explained in advance. There are no automatic recurring charges and no monthly package unless you specifically agree to one. If you have a follow-up question after a consultation, use the same number +91 9706801250 and mention when you last spoke.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the contact number?',
        a: 'The only published number is +91 9706801250. It reaches Deepak Tantrik directly by call or WhatsApp. The email address is deepaktantrik@assamtantrik.co.',
      },
      {
        q: 'Can I send a WhatsApp message instead of calling?',
        a: 'Yes. You can message +91 9706801250 directly, or use the form on this page to prepare a WhatsApp message and review it before sending.',
      },
      {
        q: 'Where are the two offices?',
        a: 'Kamakhya Temple Road, Malakhuwa, Guwahati, Assam 781010, and Mayong Ashram, Morigaon district, Assam 782411. Call before visiting either location.',
      },
      {
        q: 'How far is Mayong from Guwahati?',
        a: 'About 80 kilometres by road, usually around two hours depending on traffic. If travel is difficult, the Guwahati office or a phone consultation may be easier.',
      },
      {
        q: 'Is the first consultation really free?',
        a: 'Yes. The first conversation carries no charge and no obligation. Fees for a specific remedy are explained in full before any work begins.',
      },
    ],
    related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'verify', 'kundli-consultation'],
    hi: {
      title: 'कामाख्या तांत्रिक कांटैक्ट नंबर | दीपक तांत्रिक, असम',
      desc: 'दीपक तांत्रिक से सीधे +91 9706801250 पर कॉल या व्हाट्सएप करें। गुवाहाटी और मायोंग, असम में दो पते। तैयार संदेश भेजने की सुविधा।',
      keywords: [
        'कामाख्या तांत्रिक कांटैक्ट नंबर',
        'दीपक तांत्रिक फोन नंबर',
        'मायोंग आश्रम संपर्क',
        'दीपक तांत्रिक संपर्क',
        'असम तांत्रिक व्हाट्सएप',
        'कामाख्या कार्यालय पता',
      ],
      h1: 'दीपक तांत्रिक से संपर्क',
      sub: 'कॉल और व्हाट्सएप के लिए एक सीधा नंबर, दो भौतिक पते और निजी बातचीत शुरू करने का सरल तरीका।',
      lead: {
        h2: 'संपर्क कैसे करें',
        p: [
          `दीपक तांत्रिक के लिए एकमात्र संपर्क नंबर +91 9706801250 है। यह सामान्य कॉल और व्हाट्सएप दोनों पर काम करता है और सीधे उन तक पहुंचता है। कोई कॉल सेंटर, बुकिंग एजेंट या अलग सेवा के लिए अलग नंबर नहीं है। आप deepaktantrik@assamtantrik.co पर ईमेल भी भेज सकते हैं।`,
          `यदि समझ न आए कि क्या कहें, तो सरल रखें: अपना नाम, कहां से बोल रहे हैं, क्या हो रहा है और कब से। समस्या का निदान करने या उपाय तय करने की जरूरत नहीं। पहली बातचीत निःशुल्क और गोपनीय है और इससे यह आकलन होता है कि पारंपरिक मार्गदर्शन उपयुक्त है या नहीं।`,
          `आप इस पृष्ठ का छोटा फॉर्म भी उपयोग कर सकते हैं। यह आपकी जानकारी वेबसाइट पर संग्रहीत नहीं करता; यह आपके ब्राउज़र में व्हाट्सएप संदेश तैयार करता है ताकि आप उसे देखकर स्वयं भेज सकें।`,
        ],
      },
      form: {
        title: 'व्हाट्सएप संदेश तैयार करें',
        name: 'आपका नाम',
        phone: 'फोन नंबर',
        select: 'यह किस बारे में है?',
        desc: 'संक्षेप में बताएं कि क्या हो रहा है',
        btn: 'व्हाट्सएप खोलें',
        note: 'आपका संदेश भेजने से पहले देखने के लिए व्हाट्सएप में खुलता है। इस वेबसाइट पर कुछ भी संग्रहीत नहीं होता।',
        invalidName: 'कृपया अपना नाम लिखें।',
        invalidPhone: 'कृपया 10 से 15 अंकों का सही फोन नंबर लिखें।',
        invalidTopic: 'कृपया चुनें कि यह किस बारे में है।',
        invalidMsg: 'कृपया संक्षेप में बताएं कि क्या हो रहा है।',
      },
      deep: [
        {
          h2: 'असम में दो कार्यालय',
          p: [
            `कामाख्या मंदिर मार्ग कार्यालय मलाखुवा, गुवाहाटी, असम, पिन 781010 में नीलाचल पहाड़ी के कामाख्या मंदिर के पास है। मायोंग आश्रम मायोंग, मोरिगांव जिला, असम, पिन 782411 में है, जो गुवाहाटी से लगभग 80 किलोमीटर दूर है। दोनों सामान्य कार्य स्थान हैं, व्यावसायिक रिसेप्शन नहीं।`,
            `यदि आप स्वयं आना चाहते हैं तो पहले कॉल या व्हाट्सएप करें ताकि समय तय हो सके और आपको पता रहे कि आपके मामले के लिए कौन सा स्थान उपयुक्त है। जून में अंबुबाची मेले के दौरान मंदिर क्षेत्र में विशेष भीड़ रहती है और यात्रा धीमी होती है, इसलिए पहले से योजना बनाएं। एक मामले के लिए दोनों जगह जाने की जरूरत नहीं है।`,
          ],
        },
        {
          h2: 'कॉल करने पर क्या होता है',
          p: [
            `पहली कॉल एक बातचीत है, कोई बिक्री नहीं। दीपक तांत्रिक पूछेंगे कि क्या हुआ, कब शुरू हुआ, अब तक क्या आजमाया गया और क्या जन्म विवरण उपलब्ध है। वे केवल संदर्भ समझने के लिए स्वास्थ्य, परिवार या काम के बारे में पूछ सकते हैं। जो बात साझा न करना चाहें, उसका उत्तर न दें।`,
            `बातचीत के अंत में आपको पता होना चाहिए कि पारंपरिक उपाय उपयुक्त है या नहीं, उसमें क्या शामिल होगा, वह कहां होगा और शुल्क क्या होगा। यदि ईमानदार उत्तर यह है कि डॉक्टर, वकील, काउंसलर या परिवार का व्यावहारिक कदम जरूरी है, तो वही बताया जाएगा। आगे बढ़ने की बाध्यता नहीं है।`,
          ],
        },
        {
          h2: 'उपयोगी पहली बातचीत की तैयारी',
          p: [
            `कुछ तथ्य पास रखना मदद करता है: पूरा नाम, वह फोन नंबर जिस पर संपर्क हो सके, आप किस शहर या देश से बोल रहे हैं और समस्या की संक्षिप्त समय-रेखा। विवाह या रिश्ते के सवाल में दूसरे व्यक्ति की जन्म जानकारी तभी उपयोगी है जब उसने सहमति दी हो। व्यापार के सवाल में नोट करें कि क्या और कब बदला।`,
            `स्वास्थ्य की चिंता में अब तक मिली चिकित्सा सलाह साथ रखें और इलाज बंद न करें। कानूनी या वित्तीय विवाद में संबंधित पेशेवर से भी बात करें। पारंपरिक परामर्श सामान्य देखभाल के साथ सबसे अच्छा काम करता है, उसकी जगह नहीं।`,
          ],
        },
        {
          h2: 'दूरस्थ परामर्श और फॉलो-अप',
          p: [
            `कई लोग असम या भारत के बाहर से परामर्श लेते हैं। पहली बातचीत फोन या व्हाट्सएप पर होती है। यदि उपाय तय होता है, तो वह आपकी ओर से कामाख्या कार्यालय या मायोंग आश्रम में किया जा सकता है और पुष्टि संदेश या ईमेल से भेजी जाती है। उपस्थित रहना चाहें तभी यात्रा करें।`,
            `उपाय का शुल्क तय होता है और पहले बताया जाता है। कोई स्वचालित आवर्ती शुल्क नहीं है और बिना आपकी सहमति कोई मासिक पैकेज नहीं है। परामर्श के बाद सवाल हो तो उसी नंबर +91 9706801250 पर संपर्क करें और बताएं कि आपने पहले कब बात की थी।`,
          ],
        },
      ],
      faqs: [
        {
          q: 'संपर्क नंबर क्या है?',
          a: 'एकमात्र प्रकाशित नंबर +91 9706801250 है। यह कॉल या व्हाट्सएप से सीधे दीपक तांत्रिक तक पहुंचता है। ईमेल deepaktantrik@assamtantrik.co है।',
        },
        {
          q: 'क्या कॉल की जगह व्हाट्सएप संदेश भेज सकते हैं?',
          a: 'हां। आप सीधे +91 9706801250 पर संदेश भेज सकते हैं, या इस पृष्ठ के फॉर्म से व्हाट्सएप संदेश तैयार करके देख सकते हैं और फिर भेज सकते हैं।',
        },
        {
          q: 'दोनों कार्यालय कहां हैं?',
          a: 'कामाख्या मंदिर मार्ग, मलाखुवा, गुवाहाटी, असम 781010, और मायोंग आश्रम, मोरिगांव जिला, असम 782411। किसी भी स्थान पर जाने से पहले कॉल करें।',
        },
        {
          q: 'मायोंग गुवाहाटी से कितना दूर है?',
          a: 'सड़क मार्ग से लगभग 80 किलोमीटर, यातायात के अनुसार करीब दो घंटे। यात्रा कठिन हो तो गुवाहाटी कार्यालय या फोन परामर्श आसान हो सकता है।',
        },
        {
          q: 'क्या पहला परामर्श सच में निःशुल्क है?',
          a: 'हां। पहली बातचीत निःशुल्क है और कोई बाध्यता नहीं रखती। किसी विशिष्ट उपाय का शुल्क काम शुरू होने से पहले पूरी तरह बता दिया जाता है।',
        },
      ],
      related: ['best-tantrik-mayong', 'tantrik-baba-guwahati', 'verify', 'kundli-consultation'],
    },
  },

  verify: {
    slug: 'verify',
    file: 'verify',
    kind: 'default',
    priority: '0.8',
    changefreq: 'monthly',
    hasHi: true,
    datePublished: '2024-04-12',
    dateModified: '2026-12-20',

    title: 'Verify Deepak Tantrik: Checks Before You Call Anyone',
    desc: 'How to verify Deepak Tantrik and check any tantrik before paying: one phone number, two addresses, lineage and red flags. +91 9706801250.',
    keywords: [
      'verify deepak tantrik',
      'genuine tantrik checks',
      'avoid fake tantrik',
      'spiritual practitioner verification',
      'tantrik red flags',
      'deepak tantrik identity',
    ],
    h1: 'Verify Deepak Tantrik: How to Spot a Fake',
    sub: 'Practical checks for identity, lineage, fees and pressure, so you can decide with a clear head before paying anyone.',
    lead: {
      h2: 'Why Verification Matters',
      p: [
        `People often contact a tantrik at a difficult moment, which makes them vulnerable to pressure. Every genuine practitioner should be willing to be checked. This page explains how to verify Deepak Tantrik and offers a simple set of questions that are useful for any spiritual practitioner in Assam or elsewhere.`,
        `Deepak Tantrik's details are deliberately consistent across the whole site. The contact number is +91 9706801250. The two addresses are Kamakhya Temple Road, Malakhuwa, Guwahati, Assam 781010, and Mayong Ashram, Mayong, Morigaon district, Assam 782411. The email is deepaktantrik@assamtantrik.co. If someone contacts you claiming to be him from a different number, do not send money until you have called the published number and confirmed.`,
      ],
    },
    redFlags: [
      {
        h2: '1. Pressure, Secrecy and Money First',
        p: [
          `A dishonest operator often creates urgency or fear. They may say your family is in danger, that a deadline is closing, or that you must not tell anyone. They may demand payment before listening, ask for a large deposit without explaining the work, or send an unverified payment link. Genuine practice does not depend on panic.`,
          `A trustworthy practitioner will speak with you first, explain what they propose and give you time to decide. Deepak Tantrik's first consultation is free, and any fee is fixed and stated in advance. If someone refuses to let you call the official number or insists you deal only through an agent, treat that as a warning.`,
        ],
      },
      {
        h2: '2. Fixed Results and Control Over Others',
        p: [
          `Be sceptical of promises such as a guaranteed result within a fixed number of days, a ritual that will force someone to return, or an offer to harm an enemy. No honest practitioner can control another person's will or guarantee an outcome. Claims like these are a sign that you are being sold a fantasy, not given guidance.`,
          `Deepak Tantrik makes no fixed-outcome promise. He declines requests to harm, bind or manipulate anyone, including through vashikaran. His work is protective and reconciliatory, and he will tell you when a problem needs a doctor, lawyer or counsellor rather than a ritual.`,
        ],
      },
      {
        h2: '3. Missing Identity and Inconsistent Details',
        p: [
          `Check whether the practitioner has a full name, a stated lineage and a physical place you can visit. Be cautious if the only contact is a social media profile, if the address changes every week, or if the name and number differ between pages. Ask who trained them and where the practice is based.`,
          `For Deepak Tantrik, the lineage is a seven-generation family practice in Mayong, and the initiation was at Kamakhya Temple in Guwahati. The practice is based at the Mayong Ashram and the Kamakhya Temple Road office. You can read more on the about page, which explains the training and limits in detail.`,
        ],
      },
      {
        h2: '4. Fear, Dependency and Package Pressure',
        p: [
          `A practitioner should not keep you dependent on repeated payments or use fear to stop you asking questions. Be cautious of endless add-on rituals, sudden new problems discovered after you have paid, or pressure to keep everything secret from family. A remedy should have a clear purpose and a point at which it ends.`,
          `Deepak Tantrik does not use monthly packages to keep clients tied in. If a remedy is agreed, its duration and fee are explained before it starts. You are free to ask for a second opinion, to delay, or to say no.`,
        ],
      },
    ],
    promise: {
      h2: 'What You Get From This Practice',
      p: [
        `A free first consultation, an honest assessment and a clear answer about whether traditional guidance is appropriate. If a remedy is suggested, you will know what it is, where it will be performed and what it costs. The work is confidential and carried out only at the two stated locations or, where agreed, on your behalf.`,
        `What you will not get: a promise of a fixed result, a ritual to harm someone, a secret ritual on an unwilling person, or a request to pay through an unverified link. If you ever receive a message that contradicts these points, verify it by calling +91 9706801250 directly.`,
      ],
    },
    deep: [
      {
        h2: 'How to Check the Official Number',
        p: [
          `Save the number +91 9706801250 from this page or from the contact page. When someone calls or messages claiming to be Deepak Tantrik, end the conversation and call the saved number yourself. Ask a simple question about the practice or the published addresses. Genuine contact will be able to confirm them.`,
          `This site publishes the same number in the footer of every page. If you found the site through a search result, check that the address begins with assamtantrik.co. Be careful of lookalike pages or paid advertisements that use a different number or ask you to pay online.`,
        ],
      },
      {
        h2: 'Questions Worth Asking Any Practitioner',
        p: [
          `Before paying anyone, ask: What is your lineage and who trained you? Where can I meet you in person? Is the first conversation free? What exactly will the remedy involve, where will it happen and what is the total fee? What will you not do? A clear, calm answer to these questions tells you more than any testimonial.`,
          `You can also ask what ordinary causes might explain your problem and whether another professional should be consulted. A practitioner who is comfortable saying I do not know or you should see a doctor is usually safer than one who claims to solve everything.`,
        ],
      },
      {
        h2: 'Reporting a Problem',
        p: [
          `If someone misuses Deepak Tantrik's name, asks you for money from a different number or makes threats, do not pay. Keep a record of the messages and report the matter to the relevant platform or local authorities where appropriate. You can also inform him through the official number so that the impersonation is known.`,
          `If you have already paid someone and feel unsafe or defrauded, seek advice from local consumer or police services. No spiritual practice should make you feel trapped, and no legitimate practitioner will ask you to hide a crime.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How can I verify that I am speaking to Deepak Tantrik?',
        a: 'Call the only published number, +91 9706801250, yourself. The number and both addresses appear on every page of assamtantrik.co.',
      },
      {
        q: 'What are the warning signs of a fake tantrik?',
        a: 'Pressure to pay before listening, threats about curses or deadlines, promised outcomes within fixed days, offers to harm or control someone, no physical address and inconsistent contact details.',
      },
      {
        q: 'Does Deepak Tantrik promise results?',
        a: 'No. He offers an honest assessment and, where appropriate, a traditional remedy with a clear explanation of its limits and a fixed fee agreed in advance.',
      },
      {
        q: 'Are both addresses real?',
        a: 'Yes. The Kamakhya Temple Road office is in Malakhuwa, Guwahati 781010, and the Mayong Ashram is in Morigaon district 782411. Call before visiting.',
      },
      {
        q: 'What should I do if someone uses his name to ask for money?',
        a: 'Do not send money. Verify by calling +91 9706801250. Report the message to the platform and, if it is a crime or threat, to the appropriate authorities.',
      },
    ],
    related: ['real-tantrik-astrologer-assam', 'contact', 'about', 'best-tantrik-mayong'],
    hi: {
      title: 'तांत्रिक की पहचान कैसे करें: दीपक तांत्रिक की जांच',
      desc: 'दीपक तांत्रिक और किसी भी तांत्रिक की पहचान कैसे जांचें: एक फोन नंबर, दो पते, वंश और खतरे के संकेत। +91 9706801250 पर संपर्क करें।',
      keywords: [
        'तांत्रिक की पहचान कैसे करें',
        'असली तांत्रिक की जांच',
        'नकली तांत्रिक से बचाव',
        'तांत्रिक सत्यापन',
        'धोखाधड़ी के संकेत',
        'असम तांत्रिक पहचान',
      ],
      h1: 'तांत्रिक की पहचान कैसे करें: दीपक तांत्रिक की जांच',
      sub: 'पहचान, वंश, शुल्क और दबाव की व्यावहारिक जांच, ताकि आप किसी को भुगतान करने से पहले साफ मन से निर्णय ले सकें।',
      lead: {
        h2: 'पहचान की जांच क्यों जरूरी है',
        p: [
          `लोग अक्सर कठिन समय में किसी तांत्रिक से संपर्क करते हैं, और इस स्थिति में दबाव का शिकार होना आसान है। हर असली तांत्रिक को जांच के लिए तैयार रहना चाहिए। यह पृष्ठ बताता है कि दीपक तांत्रिक की पहचान कैसे करें और असम या कहीं भी किसी आध्यात्मिक तांत्रिक से पूछे जा सकने वाले सरल सवाल क्या हैं।`,
          `दीपक तांत्रिक की जानकारी पूरी साइट पर जानबूझकर एक ही रखी गई है। संपर्क नंबर +91 9706801250 है। दो पते कामाख्या मंदिर मार्ग, मलाखुवा, गुवाहाटी, असम 781010, और मायोंग आश्रम, मायोंग, मोरिगांव जिला, असम 782411 हैं। ईमेल deepaktantrik@assamtantrik.co है। यदि कोई अन्य नंबर से दीपक तांत्रिक होने का दावा करे, तो प्रकाशित नंबर पर कॉल कर पुष्टि किए बिना पैसा न भेजें।`,
        ],
      },
      redFlags: [
        {
          h2: '1. दबाव, गोपनीयता और पहले पैसा',
          p: [
            `बेईमान व्यक्ति अक्सर जल्दबाजी या भय पैदा करता है। वह कह सकता है कि परिवार खतरे में है, समय निकला जा रहा है या किसी को बताना मना है। वह सुनने से पहले भुगतान मांग सकता है, बिना काम समझाए बड़ी राशि मांग सकता है या असत्यापित भुगतान लिंक भेज सकता है। असली अभ्यास घबराहट पर नहीं टिकता।`,
            `भरोसेमंद तांत्रिक पहले बात करेगा, अपना प्रस्ताव समझाएगा और निर्णय का समय देगा। दीपक तांत्रिक का पहला परामर्श निःशुल्क है और कोई भी शुल्क पहले से तय तथा समझाया गया होता है। यदि कोई आधिकारिक नंबर पर कॉल करने से रोके या केवल एजेंट के जरिए बात कराए, तो यह चेतावनी है।`,
          ],
        },
        {
          h2: '2. निश्चित परिणाम और दूसरों पर नियंत्रण',
          p: [
            `ऐसे वादों पर संदेह करें कि तय दिनों में परिणाम मिल जाएगा, कोई अनुष्ठान किसी को लौटने पर मजबूर कर देगा या किसी दुश्मन को नुकसान पहुंचाया जाएगा। कोई ईमानदार तांत्रिक दूसरे की इच्छा नियंत्रित नहीं कर सकता और परिणाम की पुष्टि नहीं कर सकता। ऐसे दावे कल्पना बेचते हैं, मार्गदर्शन नहीं देते।`,
            `दीपक तांत्रिक निश्चित परिणाम का वादा नहीं करते। वे किसी को नुकसान पहुंचाने, बांधने या वश में करने की मांग अस्वीकार करते हैं, जिसमें वशीकरण भी शामिल है। उनका काम सुरक्षा और सामंजस्य का है और वे साफ बताते हैं कि कब डॉक्टर, वकील या काउंसलर जरूरी है, अनुष्ठान नहीं।`,
          ],
        },
        {
          h2: '3. पहचान की कमी और अलग-अलग जानकारी',
          p: [
            `देखें कि तांत्रिक का पूरा नाम, बताया हुआ वंश और मिलने की भौतिक जगह है या नहीं। यदि संपर्क केवल सोशल मीडिया प्रोफाइल है, पता हर हफ्ते बदलता है या नाम और नंबर पृष्ठों पर अलग हैं, तो सावधान रहें। पूछें कि उन्हें किसने सिखाया और अभ्यास कहां आधारित है।`,
            `दीपक तांत्रिक का वंश मायोंग की सात पीढ़ियों की पारिवारिक परंपरा है और दीक्षा गुवाहाटी के कामाख्या मंदिर में हुई। अभ्यास मायोंग आश्रम और कामाख्या मंदिर मार्ग कार्यालय में आधारित है। परिचय पृष्ठ प्रशिक्षण और सीमाओं को विस्तार से समझाता है।`,
          ],
        },
        {
          h2: '4. भय, निर्भरता और पैकेज का दबाव',
          p: [
            `तांत्रिक आपको बार-बार भुगतान और निर्भरता में नहीं रखना चाहिए और सवाल पूछने से रोकने के लिए भय का इस्तेमाल नहीं करना चाहिए। लगातार नए अनुष्ठान, भुगतान के बाद अचानक नई समस्याएं या परिवार से गुप्त रखने का दबाव चेतावनी है। उपाय का एक स्पष्ट उद्देश्य और अंत होना चाहिए।`,
            `दीपक तांत्रिक मासिक पैकेज से ग्राहकों को बांधे नहीं रखते। यदि उपाय तय होता है तो उसकी अवधि और शुल्क पहले बता दिया जाता है। आप दूसरी राय लेने, समय लेने या मना करने के लिए स्वतंत्र हैं।`,
          ],
        },
      ],
      promise: {
        h2: 'इस अभ्यास से आपको क्या मिलता है',
        p: [
          `निःशुल्क पहला परामर्श, ईमानदार आकलन और साफ जवाब कि पारंपरिक मार्गदर्शन उपयुक्त है या नहीं। यदि उपाय सुझाया जाए तो आपको पता होगा कि वह क्या है, कहां किया जाएगा और शुल्क क्या है। काम गोपनीय रहता है और केवल दो बताए स्थानों पर या सहमति से आपकी ओर से किया जाता है।`,
          `आपको यह नहीं मिलेगा: निश्चित परिणाम का वादा, किसी को नुकसान पहुंचाने वाला अनुष्ठान, अनिच्छुक व्यक्ति पर गुप्त अनुष्ठान, या असत्यापित लिंक से भुगतान की मांग। यदि कोई संदेश इन बातों के विपरीत लगे तो सीधे +91 9706801250 पर कॉल कर पुष्टि करें।`,
        ],
      },
      deep: [
        {
          h2: 'आधिकारिक नंबर की जांच कैसे करें',
          p: [
            `नंबर +91 9706801250 को इस या संपर्क पृष्ठ से सेव करें। जब कोई दीपक तांत्रिक होने का दावा करते हुए कॉल या संदेश करे, तो बातचीत रोकें और स्वयं उस सेव किए नंबर पर कॉल करें। अभ्यास या प्रकाशित पतों के बारे में सरल सवाल पूछें। असली संपर्क उन्हें पुष्ट कर सकेगा।`,
            `यह साइट हर पृष्ठ के फुटर में वही नंबर दिखाती है। यदि आप खोज परिणाम से साइट पर आए हैं तो देखें कि पता assamtantrik.co से शुरू होता है। मिलती-जुलती दिखने वाली साइट या भुगतान वाले विज्ञापनों से सावधान रहें जो दूसरा नंबर दें।`,
          ],
        },
        {
          h2: 'किसी भी तांत्रिक से पूछने योग्य सवाल',
          p: [
            `किसी को भी भुगतान करने से पहले पूछें: आपका वंश क्या है और आपको किसने सिखाया? मैं आपसे व्यक्तिगत रूप से कहां मिल सकता हूं? क्या पहली बातचीत निःशुल्क है? उपाय में ठीक क्या होगा, कहां होगा और कुल शुल्क क्या है? आप क्या नहीं करेंगे? इन सवालों का शांत और साफ जवाब किसी भी प्रशंसापत्र से अधिक बताता है।`,
            `यह भी पूछें कि समस्या के कौन से सामान्य कारण हो सकते हैं और क्या किसी अन्य पेशेवर से सलाह लेनी चाहिए। जो तांत्रिक यह कहने में सहज हो कि मुझे नहीं पता या डॉक्टर से मिलें, वह अक्सर उससे अधिक सुरक्षित होता है जो हर समस्या का हल होने का दावा करे।`,
          ],
        },
        {
          h2: 'समस्या की शिकायत कहां करें',
          p: [
            `यदि कोई दीपक तांत्रिक के नाम का दुरुपयोग करे, दूसरे नंबर से पैसा मांगे या धमकी दे, तो भुगतान न करें। संदेशों का रिकॉर्ड रखें और उचित होने पर संबंधित प्लेटफॉर्म या स्थानीय अधिकारियों को सूचित करें। आप आधिकारिक नंबर पर दीपक तांत्रिक को भी बता सकते हैं ताकि उन्हें इसकी जानकारी हो।`,
            `यदि आपने किसी को भुगतान कर दिया है और असुरक्षित या ठगा हुआ महसूस करते हैं, तो उपभोक्ता या पुलिस सहायता से सलाह लें। कोई भी आध्यात्मिक अभ्यास आपको फंसा हुआ महसूस नहीं कराना चाहिए और कोई असली तांत्रिक किसी अपराध को छिपाने के लिए नहीं कहेगा।`,
          ],
        },
      ],
      faqs: [
        {
          q: 'कैसे पता चले कि मैं दीपक तांत्रिक से ही बात कर रहा हूं?',
          a: 'एकमात्र प्रकाशित नंबर +91 9706801250 पर स्वयं कॉल करें। यह नंबर और दोनों पते assamtantrik.co के हर पृष्ठ पर हैं।',
        },
        {
          q: 'नकली तांत्रिक के चेतावनी संकेत क्या हैं?',
          a: 'सुनने से पहले भुगतान का दबाव, शाप या समय-सीमा की धमकी, तय दिनों में परिणाम का वादा, किसी को नुकसान या नियंत्रित करने की पेशकश, भौतिक पते का अभाव और अलग-अलग संपर्क विवरण।',
        },
        {
          q: 'क्या दीपक तांत्रिक परिणाम का वादा करते हैं?',
          a: 'नहीं। वे ईमानदार आकलन और जहां उपयुक्त हो पारंपरिक उपाय देते हैं, जिसकी सीमाएं साफ बताई जाती हैं और शुल्क पहले तय किया जाता है।',
        },
        {
          q: 'क्या दोनों पते असली हैं?',
          a: 'हां। कामाख्या मंदिर मार्ग कार्यालय मलाखुवा, गुवाहाटी 781010 में और मायोंग आश्रम मोरिगांव जिला 782411 में है। आने से पहले कॉल करें।',
        },
        {
          q: 'यदि कोई उनके नाम से पैसा मांगे तो क्या करें?',
          a: 'पैसा न भेजें। +91 9706801250 पर कॉल कर पुष्टि करें। संदेश की शिकायत प्लेटफॉर्म पर करें और यदि यह अपराध या धमकी है तो उचित अधिकारियों को बताएं।',
        },
      ],
      related: ['real-tantrik-astrologer-assam', 'contact', 'about', 'best-tantrik-mayong'],
    },
  },
};

module.exports = CORE;

// Copy for the Sankranti campaign page (src/pages/Sankranti.jsx) and its film. Telugu first: it's for the Godavari
// districts. Theme: "ఇంకొకరికి చోటు — One more at the table": Godavari homes make room for one more; guests from the
// cities find a home for the festival. The `story` chapters walk through the festival as it's lived there (Bhogi
// fires, muggulu and gobbemmalu, Haridasulu, Gangireddulu, pindi vantalu, the harvest, kites, Kanuma and the Prabhala
// Theertham), each ending with the room it makes for one more. English says "Sankranti (Pongal)" once, for others.
// The people in `matches` are examples, and the page says so.
// The campaign runs through Mukkanuma, 17 Jan 2027 (IST): after that the home page's Sankranti button and popup
// disappear and /sankranti sends visitors to the home page.
export const SANKRANTI_ENDS = new Date('2027-01-18T00:00:00+05:30');

export const sankrantiCopy = {
  te: {
    seoTitle: 'సంక్రాంతి 2027: గోదావరి పల్లెల్లో, ఒక కుటుంబంతో పండుగ',
    seoDesc: 'సంక్రాంతి 2027ను గోదావరి పల్లెలో ఒక కుటుంబంతో జరుపుకోండి: భోగి జనవరి 14, సంక్రాంతి 15, కనుమ 16. Sankranti (Sankranthi) in Godavari villages.',
    kicker: 'సంక్రాంతి 2027 · గోదావరి జిల్లాలు',
    titleLead: 'ఇంకొకరికి చోటు.',
    titleLines: ['ఈ సంక్రాంతికి,', 'గోదావరి ఇళ్లలో.'], // set as separate lines: the same in every font, so nothing shifts
    lead: 'సంక్రాంతి అంటేనే ఇంటికి రావడం: భోగి జనవరి 14, సంక్రాంతి 15, కనుమ 16 (2027). ఇల్లు చేరలేనివాళ్లకు, పల్లె పండుగ చూడాలనుకునేవాళ్లకు — గోదావరి కుటుంబాలు తమ ఇంట్లో ఒక చోటు చేస్తున్నాయి.',
    ctaHost: 'హోస్ట్‌గా చేరండి',
    ctaGuest: 'బస వెతకండి',
    facts: ['చేరడం ఉచితం', 'కమిషన్ లేదు', 'ఫోన్ ధృవీకరించిన సభ్యులు'],
    scroll: 'కిందికి జరపండి — పండుగ మొదలవుతుంది',
    photo: 'ఫోటో',
    photos: 'ఫోటోలు',
    photosChanged: 'ఈ పేజీ కోసం పరిమాణం మార్చాం',

    example: {
      tag: 'ఉదాహరణ',
      title: 'ఒక జోడీ ఇలా కలుస్తుంది',
      guest: 'అతిథి పోస్ట్',
      host: 'హోస్ట్ పోస్ట్',
      chat: 'యాప్‌లో ప్రైవేట్ చాట్',
    },
    matches: {
      hyderabad: {
        city: 'హైదరాబాద్',
        guest: { name: 'రవి', from: 'హైదరాబాద్ నుంచి', msg: '“ఈసారి ఇంటికి వెళ్లలేకపోతున్నా. పల్లెలో, ఒక కుటుంబంతో సంక్రాంతి చూడాలని ఉంది.”', meta: ['భోగి – కనుమ', '1 అతిథి'] },
        host: { name: 'లక్ష్మి', where: 'అమలాపురం, కోనసీమ', msg: '“మా ఇంట్లో ఇంకొకరికి చోటు ఉంది. భోజనం మాతోనే.”', price: 'ఉచితం' },
      },
      bengaluru: {
        city: 'బెంగళూరు',
        guest: { name: 'అనన్య', from: 'బెంగళూరు నుంచి', msg: '“మా పిల్లలు పల్లె సంక్రాంతి ఎప్పుడూ చూడలేదు.”', meta: ['భోగి – కనుమ', '3 అతిథులు'] },
        host: { name: 'సుబ్బారావు', where: 'రాజోలు, కోనసీమ', msg: '“పెద్ద ఇల్లు, ఒక గది ఖాళీ. గంగిరెద్దులు మా వీధికే వస్తాయి.”', price: '₹900 / రోజుకు' },
      },
      chennai: {
        city: 'చెన్నై',
        guest: { name: 'కార్తీక్', from: 'చెన్నై నుంచి', msg: '“చెన్నైలో పొంగల్ చూశాను. ఈసారి గోదావరి సంక్రాంతి.”', meta: ['సంక్రాంతి – కనుమ', '1 అతిథి'] },
        host: { name: 'పద్మ', where: 'భీమవరం', msg: '“ముగ్గులు వేయడం నేర్పిస్తాను. అరిసెలు మా ఇంట్లోనే.”', price: 'ఉచితం' },
      },
      mumbai: {
        city: 'ముంబై',
        guest: { name: 'మీర', from: 'ముంబై నుంచి', msg: '“ఉద్యోగం ముంబైలో. ఇంటికి దూరంగా ఇదే మొదటి సంక్రాంతి.”', meta: ['భోగి – సంక్రాంతి', '2 అతిథులు'] },
        host: { name: 'వెంకటేశ్వరరావు', where: 'కొత్తపేట, కోనసీమ', msg: '“భోగి మంట మా వాకిట్లోనే. మీరూ రండి.”', price: '₹700 / రోజుకు' },
      },
    },

    story: [
      { key: 'bhogi', short: 'భోగి', kicker: 'భోగి · మొదటి రోజు', title: 'భోగి మంటలు', text: 'తెల్లవారకముందే వీధి వీధినా భోగి మంటలు. పాతదంతా మంటలో వేసి, కొత్తకు స్వాగతం.', room: 'మంట చుట్టూ ఇంకొకరికి చోటు.' },
      { key: 'muggulu', short: 'ముగ్గులు', kicker: 'వాకిళ్లలో', title: 'ముగ్గులు, గొబ్బెమ్మలు', text: 'వీధి వీధంతా రంగుల ముగ్గులు — ఒక్కో వాకిట్లో ఒక్కో ముగ్గు, మధ్యలో బంతిపూలతో గొబ్బెమ్మలు. ముగ్గుల పోటీలు, గొబ్బి పాటలు.', room: 'మీ అతిథికి ముగ్గు వేయడం నేర్పించండి.' },
      { key: 'haridasu', short: 'హరిదాసులు', kicker: 'సంక్రాంతి ఉదయం', title: 'హరిదాసులు', text: '“హరిలో రంగ హరీ” అంటూ తెల్లవారుజామునే గుమ్మం ముందుకు హరిదాసు. అక్షయపాత్రలో బియ్యం పోసి, ఆశీర్వాదం తీసుకుంటారు.', room: 'పట్నంలో పెరిగినవాళ్లకు, జీవితాంతం గుర్తుండే ఉదయం.' },
      { key: 'gangireddu', short: 'గంగిరెద్దులు', kicker: 'వీధుల్లో', title: 'గంగిరెద్దులు', text: 'సన్నాయి మేళానికి తల ఊపుతూ, రంగుల బొంతలతో అలంకరించిన గంగిరెద్దులు ఇంటింటికీ వస్తాయి.', room: 'అతిథుల పిల్లలకు, పండుగలో ఇదే పెద్ద వింత.' },
      { key: 'pindi', short: 'పిండి వంటలు', kicker: 'వంటింట్లో', title: 'పిండి వంటలు', text: 'వారం ముందు నుంచే అరిసెలు, సకినాలు, చక్కిలాలు, కజ్జికాయలు; ఆత్రేయపురంలో మట్టి కుండపై పూతరేకులు.', room: 'ఇంటి పిండి వంటలు — ఇంకొకరికీ ఒక డబ్బా.' },
      { key: 'panta', short: 'పంట పొలాలు', kicker: 'పంటల పండుగ', title: 'పంట పొలాలు', text: 'పంట ఇంటికి వచ్చింది. బంగారు వరి చేలు, కొబ్బరి తోటలు, గోదావరి కాలువలు — కోనసీమ నిండుగా ఉంటుంది.', room: 'కొత్త బియ్యంతో పొంగలి — ఇంకో పళ్లెం ఎక్కువే.' },
      { key: 'kites', short: 'గాలిపటాలు', kicker: 'ఆకాశంలో', title: 'గాలిపటాలు', text: 'మేడల మీద, బీచ్‌ల మీద పిల్లలూ పెద్దలూ; ఆకాశం నిండా రంగుల గాలిపటాలు, దారాలు తెగే పోటీలు.', room: 'ఇంకో గాలిపటం, ఇంకో దారం — మీ అతిథికీ.' },
      { key: 'kanuma', short: 'కనుమ', kicker: 'కనుమ · మూడవ రోజు', title: 'కనుమ, ప్రభల తీర్థం', text: 'పశువులకు పూజ, కుటుంబమంతా విందు. కోనసీమలో ప్రభలు పొలాలు, కాలువలు దాటి తీర్థానికి చేరతాయి.', room: 'ఈ దృశ్యం చూడటానికే దూరాల నుంచి వస్తారు.' },
    ],

    sidesKicker: 'ఇద్దరికీ',
    sidesTitle: 'చోటు ఇచ్చేవాళ్లకు, చోటు వెతికేవాళ్లకు.',
    sides: [
      {
        who: 'హోస్ట్‌లకు',
        items: [
          { icon: 'fire', title: 'పండుగను పంచుకోండి', desc: 'భోగి మంటలు, ముగ్గులు, అరిసెలు. ఎవరికైనా జీవితాంతం గుర్తుండే సంక్రాంతి.' },
          { icon: 'rules', title: 'మీ నియమాలే', desc: 'ఏ రోజులు, ఎంతమంది, ఎవరికి — మీరే నిర్ణయిస్తారు. ఎప్పుడైనా వద్దనవచ్చు.' },
          { icon: 'price', title: 'ఉచితంగా, లేదా న్యాయమైన ధరకు', desc: 'అతిథులు నేరుగా మీకే చెల్లిస్తారు; ఫెస్టివ్ గెస్ట్ ఏమీ తీసుకోదు.' },
        ],
      },
      {
        who: 'అతిథులకు',
        items: [
          { icon: 'village', title: 'నిజమైన పల్లె సంక్రాంతి', desc: 'ముగ్గులు, గంగిరెద్దులు, ఇంటి భోజనం — ఒక కుటుంబంతో.' },
          { icon: 'home', title: 'హోటళ్లు నిండినా, ఒక ఇల్లు', desc: 'పండుగ రోజుల్లో పట్టణాలు నిండిపోతాయి. పల్లెలో ఒక కుటుంబం చోటు చేస్తుంది.' },
          { icon: 'safe', title: 'ముందే తెలుసుకోండి', desc: 'ఫోన్ ధృవీకరించిన హోస్ట్‌లు, సమీక్షలు, యాప్‌లో ప్రైవేట్ చాట్.' },
        ],
      },
    ],

    howKicker: 'ఎలా',
    howTitle: 'మూడు అడుగులు.',
    howAs: { guest: 'నాకు బస కావాలి', host: 'నేను చోటిస్తాను' },
    how: {
      guest: [
        { title: 'ఉచితంగా చేరండి', desc: 'పేరు, ఊరు, ఫోన్ కోడ్ — రెండు నిమిషాలు.' },
        { title: 'మీ ప్రయాణం పోస్ట్ చేయండి', desc: 'ఏ ఊరు, ఏ రోజులు, ఎంతమంది. గోదావరి హోస్ట్‌లు చూసి పలకరిస్తారు.' },
        { title: 'మాట్లాడి, నిర్ణయించుకోండి', desc: 'యాప్‌లో ప్రైవేట్‌గా చాట్ చేయండి. ఇద్దరికీ నచ్చితేనే.' },
      ],
      host: [
        { title: 'ఉచితంగా చేరండి', desc: 'హోస్ట్‌గా: పేరు, ఊరు, ఫోన్ కోడ్ — రెండు నిమిషాలు.' },
        { title: '“సంక్రాంతికి ఆతిథ్యం” పోస్ట్ చేయండి', desc: 'ఏ రోజులు, ఎంతమంది, ఉచితమా లేక మీ ధరా — మీరే నిర్ణయించండి.' },
        { title: 'మీ అతిథిని ఎంచుకోండి', desc: 'చాట్ చేసి, ప్రొఫైల్ చూసి, మీకు నచ్చితేనే ఒప్పుకోండి.' },
      ],
    },

    trustKicker: 'నమ్మకం',
    trustTitle: 'ముందే తెలుసుకుని, నిశ్చింతగా.',
    trust: [
      { icon: 'phone', title: 'ఫోన్ ధృవీకరణ', desc: 'ప్రతి సభ్యుని ఫోన్ నంబర్ కోడ్‌తో ధృవీకరించబడుతుంది.' },
      { icon: 'chat', title: 'ప్రైవేట్ చాట్', desc: 'ఏర్పాట్లన్నీ యాప్‌లోనే మాట్లాడుకోండి.' },
      { icon: 'star', title: 'సమీక్షలు', desc: 'ఇతర సభ్యులు రాసిన సమీక్షలు ముందే చదవండి.' },
      { icon: 'guide', title: 'భద్రతా మార్గదర్శకాలు', desc: 'ఇద్దరికీ స్పష్టమైన నియమాలు.', link: 'చదవండి' },
    ],

    quote: 'అతిథి దేవో భవ.',
    finalTitle: 'పండుగకు ఇంకా కొన్ని వారాలే.',
    finalText: 'ఇప్పుడే చేరండి — చోటు ఇవ్వడానికైనా, చోటు వెతకడానికైనా.',
    login: 'ఇప్పటికే సభ్యులా?',
    loginLink: 'లాగిన్ అవ్వండి',

    film: {
      label: 'సంక్రాంతి చిత్రం: తెల్లవారే గోదావరి, చోటు చేస్తున్న ఒక ఇల్లు, దారిలో ఉన్న ఒక అతిథి, ముగ్గు, భోగి మంట, గాలిపటాలు; చివరికి ఫెస్టివ్ గెస్ట్ గుర్తు.',
      title: 'సంక్రాంతి · గోదావరి',
      captions: ['సంక్రాంతి వచ్చేసింది.', 'ఒక ఇల్లు చోటు చేస్తోంది.', 'ఒక అతిథి దారిలో ఉన్నారు.', 'అతిథి దేవో భవ.', 'ఇంకొకరికి చోటు.'],
      pause: 'ఆపండి',
      play: 'చూపించండి',
      replay: 'మళ్ళీ చూడండి',
      loading: 'చిత్రం వస్తోంది…',
    },
    banner: 'ఇంకొకరికి చోటు — సంక్రాంతి',
    bannerSub: 'గోదావరి హోస్ట్‌లకు, అతిథులకు',

    tale: {
      eyebrow: 'ఒక సంక్రాంతి కథ',
      heading: 'నలుగురు స్నేహితులు. అక్కడ తెలిసినవాళ్లు ఎవరూ లేరు. గుర్తుండిపోయే సంక్రాంతి.',
      sub: 'గోదావరి పల్లెలో తెలియని వాళ్ల ఇల్లు పండగకి వాళ్ల ఇల్లుగా ఎలా మారిందో, 30 సెకన్లలో.',
      label: 'ఒక యానిమేషన్ కథ. హైదరాబాద్‌లో ఉన్న నలుగురు స్నేహితులు గోదావరి పల్లెల్లో సంక్రాంతి చేసుకోవాలనుకుంటారు, కానీ అక్కడ ఎవరూ తెలియదు, లాడ్జిలు నిండిపోయాయి లేదా చాలా ఖరీదు. కిరణ్ ఫెస్టివ్ గెస్ట్‌లో వాళ్ల ప్రయాణం పోస్ట్ చేస్తాడు. రాజమహేంద్రవరం దగ్గర ఒక కుటుంబం నలుగురికీ చోటుందని జవాబిస్తుంది. రాత్రి బస్సులో గోదావరి దాటి వెళ్లి, గాలిపటాలు, ముగ్గు, పొంగలి కుండతో పండగ చేసుకుంటారు.',
      title: 'సంక్రాంతి · గోదావరి',
      captions: [
        'హైదరాబాద్‌లో నలుగురు స్నేహితులు. సంక్రాంతికి ఇంకా రెండు వారాలే.',
        'పండగ గోదావరి పల్లెల్లో చేసుకోవాలని ఉంది, కానీ అక్కడ ఎవరూ తెలియదు.',
        'కిరణ్ ఫెస్టివ్ గెస్ట్‌లో వాళ్ల ప్రయాణం పోస్ట్ చేస్తాడు.',
        'రాజమహేంద్రవరం దగ్గర ఒక కుటుంబం జవాబిస్తుంది: “నలుగురికీ చోటుంది.”',
        'రాత్రి బస్సు, తెల్లవారే గోదావరి.',
        'గాలిపటాలు, ముగ్గు, పొంగలి కుండ — ఫెస్టివ్ గెస్ట్‌లో కలిసిన కుటుంబంతో.',
        'ఇంకొకరికి చోటు. ఈసారి నలుగురికి.',
      ],
      city: 'హైదరాబాద్',
      village: 'రాజమహేంద్రవరం',
      distance: '≈ 400 కి.మీ · రాత్రి ప్రయాణం',
      note: 'సంక్రాంతి సెలవులు',
      noteWhen: 'భోగి నుంచి కనుమ · జనవరి 14 – 16',
      dream: 'ఈసారి సంక్రాంతి గోదావరిలోనా?',
      worry: 'కానీ అక్కడ మనకెవరూ తెలియదు…',
      lodges: ['లాడ్జి · ₹4,500 / రాత్రి', 'హోటల్ · ₹6,200 / రాత్రి', 'ఖాళీ లేదు'],
      guest: 'కిరణ్',
      guestFrom: 'అతిథి · హైదరాబాద్',
      tag: 'సంక్రాంతి',
      rows: ['రాజమహేంద్రవరం దగ్గర, తూర్పు గోదావరి', 'జనవరి 14 – 16 · 2 రాత్రులు', '4 స్నేహితులు'],
      post: 'ప్రయాణం పోస్ట్ చేయండి',
      host: 'లక్ష్మి',
      hostFrom: 'హోస్ట్ · కడియం',
      reply: 'సంక్రాంతికి మా ఇంటికి రండి! మీ నలుగురికీ చోటుంది 🙂',
      cta: 'సంక్రాంతికి హోస్ట్‌ను వెతకండి',
      ctaHost: 'ఈ సంక్రాంతికి ఒక అతిథికి చోటివ్వండి',
      watch: '30 సెకన్ల కథ చూడండి',
      close: 'మూసివేయండి',
      pause: 'ఆపండి',
      play: 'చూపించండి',
      replay: 'మళ్ళీ చూడండి',
    },
  },

  en: {
    // what people type: Sankranti and Sankranthi (both spellings are common), 2027, Godavari villages
    seoTitle: 'Sankranti (Sankranthi) 2027 in Godavari Villages',
    seoDesc: 'Spend Sankranti (Sankranthi) 2027 in a Godavari village with a local family: Bhogi 14, Sankranti 15, Kanuma 16 January. Find a home, or host a guest.',
    kicker: 'Sankranti (Pongal) 2027 · Godavari districts',
    titleLead: 'One more at the table.',
    titleLines: ['This Sankranti,', 'in Godavari homes.'],
    lead: 'Sankranti, or Sankranthi, is about coming home: Bhogi on 14 January 2027, Sankranti on the 15th, Kanuma on the 16th. For those who can’t get home, or want to see a village Sankranti, Godavari families are making room at their table.',
    ctaHost: 'Join as a host',
    ctaGuest: 'Find a stay',
    facts: ['Free to join', 'No commission', 'Phone-verified members'],
    scroll: 'Scroll — the festival begins',
    photo: 'Photo',
    photos: 'Photographs',
    photosChanged: 'resized for this page',

    example: {
      tag: 'Example',
      title: 'How a guest meets a host',
      guest: 'Guest’s post',
      host: 'Host’s post',
      chat: 'Private chat in the app',
    },
    matches: {
      hyderabad: {
        city: 'Hyderabad',
        guest: { name: 'Ravi', from: 'From Hyderabad', msg: '“I can’t get home this year. I’d love a village Sankranti, with a family.”', meta: ['Bhogi – Kanuma', '1 guest'] },
        host: { name: 'Lakshmi', where: 'Amalapuram, Konaseema', msg: '“There’s room for one more in our home. You’ll eat with us.”', price: 'Free' },
      },
      bengaluru: {
        city: 'Bengaluru',
        guest: { name: 'Ananya', from: 'From Bengaluru', msg: '“Our children have never seen a village Sankranti.”', meta: ['Bhogi – Kanuma', '3 guests'] },
        host: { name: 'Subba Rao', where: 'Razole, Konaseema', msg: '“A big house with a spare room. The Gangireddulu come down our street.”', price: '₹900 / day' },
      },
      chennai: {
        city: 'Chennai',
        guest: { name: 'Karthik', from: 'From Chennai', msg: '“I know Pongal in Chennai. This time, a Godavari Sankranti.”', meta: ['Sankranti – Kanuma', '1 guest'] },
        host: { name: 'Padma', where: 'Bhimavaram', msg: '“I’ll teach you to draw muggulu. The ariselu are made at home.”', price: 'Free' },
      },
      mumbai: {
        city: 'Mumbai',
        guest: { name: 'Meera', from: 'From Mumbai', msg: '“I work in Mumbai. This is my first Sankranti away from home.”', meta: ['Bhogi – Sankranti', '2 guests'] },
        host: { name: 'Venkateswara Rao', where: 'Kothapeta, Konaseema', msg: '“The Bhogi fire is right at our door. Come.”', price: '₹700 / day' },
      },
    },

    story: [
      { key: 'bhogi', short: 'Bhogi', kicker: 'Bhogi · day one', title: 'The Bhogi fires', text: 'Before dawn, a fire in every street. The old goes into the flames, and the new is welcomed.', room: 'Room for one more around the fire.' },
      { key: 'muggulu', short: 'Muggulu', kicker: 'At every door', title: 'Muggulu and gobbemmalu', text: 'A whole street in colour: a muggu at every door, gobbemmalu with marigolds at their hearts, muggu contests and gobbi songs.', room: 'Teach your guest to draw one.' },
      { key: 'haridasu', short: 'Haridasulu', kicker: 'Sankranti morning', title: 'Haridasulu', text: 'The Haridasu arrives at dawn singing “Harilo ranga hari”; families pour rice into his akshaya patra and take his blessing.', room: 'For anyone who grew up in a city, a morning they’ll never forget.' },
      { key: 'gangireddu', short: 'Gangireddulu', kicker: 'In the streets', title: 'Gangireddulu', text: 'Gangireddulu in bright quilts and bells go door to door, nodding to the nadaswaram.', room: 'For a guest’s children, the wonder of the festival.' },
      { key: 'pindi', short: 'Pindi vantalu', kicker: 'In the kitchen', title: 'Pindi vantalu: festival sweets', text: 'For a week before: ariselu, sakinalu, chakkilalu and kajjikayalu; in Atreyapuram, pootharekulu made on an upturned clay pot.', room: 'Home-made sweets — and a box for one more.' },
      { key: 'panta', short: 'The harvest', kicker: 'A harvest festival', title: 'Panta polalu: the harvest', text: 'The harvest is home. Golden paddy, coconut groves and Godavari canals: Konaseema at its fullest.', room: 'Pongali from the new rice — and one more plate.' },
      { key: 'kites', short: 'Kites', kicker: 'In the sky', title: 'Galipatalu: kites', text: 'On every terrace and beach, young and old; a sky full of kites, and string-cutting duels.', room: 'One more kite, one more string — for your guest too.' },
      { key: 'kanuma', short: 'Kanuma', kicker: 'Kanuma · day three', title: 'Kanuma and the Prabhala Theertham', text: 'The cattle honoured, a family feast, and in Konaseema the prabhalu carried across fields and canals to the theertham.', room: 'People travel from far away just to see this.' },
    ],

    sidesKicker: 'For both',
    sidesTitle: 'For those who make room, and those who need one.',
    sides: [
      {
        who: 'For hosts',
        items: [
          { icon: 'fire', title: 'Share the festival', desc: 'Bhogi fires, muggulu, ariselu. A Sankranti someone will remember for life.' },
          { icon: 'rules', title: 'Your rules', desc: 'Which days, how many, and who: you decide. Say no any time.' },
          { icon: 'price', title: 'Free, or a fair price', desc: 'Guests pay you directly; FestiveGuest takes nothing.' },
        ],
      },
      {
        who: 'For guests',
        items: [
          { icon: 'village', title: 'A real village Sankranti', desc: 'Muggulu, Gangireddulu, home food — with a family.' },
          { icon: 'home', title: 'A home when hotels are full', desc: 'Towns fill up over the festival. In the village, a family makes room.' },
          { icon: 'safe', title: 'Know before you go', desc: 'Phone-verified hosts, reviews and private chat in the app.' },
        ],
      },
    ],

    howKicker: 'How it works',
    howTitle: 'Three steps.',
    howAs: { guest: 'I need a stay', host: 'I can make room' },
    how: {
      guest: [
        { title: 'Join free', desc: 'Name, town and a phone code: two minutes.' },
        { title: 'Post your trip', desc: 'Where, which days, how many. Godavari hosts see it and say hello.' },
        { title: 'Chat, then decide', desc: 'Talk privately in the app. It happens only if you both say yes.' },
      ],
      host: [
        { title: 'Join free', desc: 'As a host: name, town and a phone code — two minutes.' },
        { title: 'Post “Hosting for Sankranti”', desc: 'Which days, how many, free or your price: you decide.' },
        { title: 'Choose your guest', desc: 'Chat, read their profile, and say yes only if you’re happy.' },
      ],
    },

    trustKicker: 'Trust',
    trustTitle: 'Know first, then go.',
    trust: [
      { icon: 'phone', title: 'Phone verified', desc: 'Every member confirms their phone number with a code.' },
      { icon: 'chat', title: 'Private chat', desc: 'Make every arrangement inside the app.' },
      { icon: 'star', title: 'Reviews', desc: 'Read what other members have written before you decide.' },
      { icon: 'guide', title: 'Safety guidelines', desc: 'Clear rules for both sides.', link: 'Read them' },
    ],

    quote: '“Atithi devo bhava” — the guest is God.',
    finalTitle: 'Sankranti is only weeks away.',
    finalText: 'Join now — to make room, or to find one.',
    login: 'Already a member?',
    loginLink: 'Log in',

    film: {
      label: 'A short Sankranti film: the Godavari at dawn, a home making room, a guest on the way, a muggu, the Bhogi fire and kites, ending with the FestiveGuest emblem.',
      title: 'Sankranti · Godavari',
      captions: ['Sankranti is here.', 'A home makes room.', 'A guest is on the way.', 'Atithi devo bhava: the guest is God.', 'One more at the table.'],
      pause: 'Pause',
      play: 'Play',
      replay: 'Watch again',
      loading: 'Loading the film…',
    },
    banner: 'One more at the table — Sankranti',
    bannerSub: 'For Godavari hosts and guests',

    // the landing page's animated story (SankrantiTale.jsx)
    tale: {
      eyebrow: 'A Sankranti story',
      heading: 'Four friends. Nobody they knew. A Sankranti to remember.',
      sub: 'How a stranger’s home in the Godavari villages became theirs for the festival, in 30 seconds.',
      label: 'An animated story. Four friends in Hyderabad want to spend Sankranti in the Godavari villages, but they don’t know anyone there and the lodges are full or costly. Kiran posts their trip on FestiveGuest. A family near Rajahmundry replies that there is room for all four. They take an overnight bus across the Godavari, and spend the festival with kites, a muggu and the Pongal pot.',
      title: 'Sankranti · Godavari',
      captions: [
        'Four friends in Hyderabad. Sankranti is two weeks away.',
        'They want it in the Godavari villages, but they don’t know anyone there.',
        'Kiran finds FestiveGuest and posts their trip.',
        'A family near Rajahmundry replies: “There’s room for all four.”',
        'An overnight bus, and the Godavari at sunrise.',
        'Kites, a muggu and the Pongal pot, with a family they met on FestiveGuest.',
        'One more at the table. This time, four more.',
      ],
      city: 'Hyderabad',
      village: 'Rajahmundry',
      distance: '≈ 400 km · overnight',
      note: 'Sankranti holidays',
      noteWhen: 'Bhogi to Kanuma · 14 – 16 Jan',
      dream: 'Sankranti in Godavari this year?',
      worry: 'But we don’t know anyone there…',
      lodges: ['Lodge · ₹4,500 / night', 'Hotel · ₹6,200 / night', 'Sold out'],
      guest: 'Kiran',
      guestFrom: 'Guest · Hyderabad',
      tag: 'Sankranti',
      rows: ['Near Rajahmundry, East Godavari', '14 – 16 Jan · 2 nights', '4 friends'],
      post: 'Post my trip',
      host: 'Lakshmi',
      hostFrom: 'Host · Kadiyam',
      reply: 'Come home for Sankranti! There’s room for all four of you 🙂',
      cta: 'Find a host for Sankranti',
      ctaHost: 'Host a guest this Sankranti',
      watch: 'Watch the 30-second story',
      close: 'Close',
      pause: 'Pause',
      play: 'Play',
      replay: 'Watch again',
    },
  },
};

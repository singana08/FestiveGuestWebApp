// The city pages (/stay/<slug>): "temporary stay in <city>", "homestay <city>" and "stay with locals" are what people
// actually search for. Each city says why people come there, in its own words: Google treats pages that differ only
// by the city name as doorway pages. Plain JS: src/seo/pages.js and the build read it too.
// Local facts are kept to well-known ones; have someone from each city read them.
//
// kind -> icon on the page: festival, exam, work, hospital, travel, family
export const CITIES = [
  {
    slug: 'rajahmundry', name: 'Rajahmundry', state: 'Andhra Pradesh',
    match: ['Rajahmundry', 'Rajamahendravaram', 'Rajamundry'],
    intro: 'Rajahmundry (Rajamahendravaram) sits on the Godavari, and people come for many reasons: Sankranti with family in the delta villages, an exam or a new job, a hospital visit, or a boat trip up to Papikondalu. A local host gives you a room in a home nearby, and someone who knows the town.',
    reasons: [
      { kind: 'festival', title: 'Sankranti and the Pushkaralu', text: 'Sankranti brings families home to the Godavari villages every January, and the Godavari Pushkaralu, held once in twelve years, are due again in 2027. Rooms go fast in festival weeks.' },
      { kind: 'travel', title: 'Papikondalu and the river', text: 'Boat trips into the Papikondalu gorge start from near Rajahmundry, and the Godavari bridges make a good evening walk. A host can tell you which day trips are worth it.' },
      { kind: 'exam', title: 'Exams, admissions and interviews', text: 'Colleges, exam centres and job interviews bring people in for a day or two. Staying the night before means no early-morning bus on the day.' },
      { kind: 'hospital', title: 'Hospital visits', text: 'Families coming with a patient from the surrounding towns often need somewhere to stay for a few days, close to the hospital and to a home-cooked meal.' },
    ],
    te: {
      name: 'రాజమహేంద్రవరం', state: 'ఆంధ్రప్రదేశ్', in: 'రాజమహేంద్రవరంలో', to: 'రాజమహేంద్రవరానికి',
      intro: 'గోదావరి ఒడ్డున ఉన్న రాజమహేంద్రవరానికి (రాజమండ్రి) ఎన్నో కారణాలతో వస్తారు: డెల్టా పల్లెల్లో కుటుంబంతో సంక్రాంతి, పరీక్ష లేదా కొత్త ఉద్యోగం, ఆసుపత్రి పని, లేదా పాపికొండలు పడవ ప్రయాణం. స్థానిక హోస్ట్ అంటే దగ్గర్లోనే ఒక ఇంట్లో గది, ఊరు తెలిసిన మనిషి.',
      reasons: [
        { title: 'సంక్రాంతి, పుష్కరాలు', text: 'ప్రతి జనవరిలో సంక్రాంతికి కుటుంబాలు గోదావరి పల్లెలకు చేరతాయి. పన్నెండేళ్లకోసారి వచ్చే గోదావరి పుష్కరాలు మళ్లీ 2027లో. పండుగ వారాల్లో గదులు త్వరగా నిండిపోతాయి.' },
        { title: 'పాపికొండలు, గోదావరి', text: 'పాపికొండల పడవ ప్రయాణాలు రాజమహేంద్రవరం దగ్గర్నుంచే మొదలవుతాయి; సాయంత్రం గోదావరి వంతెనల దగ్గర నడక బాగుంటుంది. ఏ ప్రయాణం విలువైనదో హోస్ట్ చెప్పగలరు.' },
        { title: 'పరీక్షలు, అడ్మిషన్లు, ఇంటర్వ్యూలు', text: 'కాలేజీలు, పరీక్షా కేంద్రాలు, ఉద్యోగ ఇంటర్వ్యూల కోసం ఒకటి రెండు రోజులు వస్తారు. ముందు రోజు రాత్రే ఇక్కడ ఉంటే, ఆ రోజు తెల్లవారుజామున బస్సు పట్టే పని ఉండదు.' },
        { title: 'ఆసుపత్రి పని', text: 'చుట్టుపక్కల ఊళ్ల నుంచి రోగితో వచ్చే కుటుంబాలకు ఆసుపత్రికి దగ్గరగా, ఇంటి భోజనం దొరికేలా కొన్ని రోజులు ఉండే చోటు కావాలి.' },
      ],
    },
  },
  {
    slug: 'kakinada', name: 'Kakinada', state: 'Andhra Pradesh',
    match: ['Kakinada'],
    intro: 'Kakinada is a port city on the Godavari coast. People come for JNTU Kakinada, the Government General Hospital, work at the port and the industries around it, and Sankranti in the nearby villages. A local host means a room in a home, not a lodge.',
    reasons: [
      { kind: 'exam', title: 'JNTU Kakinada', text: 'Exams, admissions and counselling at JNTU Kakinada bring students and parents from across the state, often for a night or two.' },
      { kind: 'hospital', title: 'Government General Hospital', text: 'The GGH and the city’s other hospitals serve the whole district; families with a patient often need a place to stay nearby for several days.' },
      { kind: 'work', title: 'Port and industry jobs', text: 'The port and the industries around Kakinada bring interviews, joining days and short postings. A host helps while you look for something longer.' },
      { kind: 'festival', title: 'Sankranti on the coast', text: 'Sankranti and family functions in the villages around Kakinada and Konaseema fill every house in January; Coringa’s mangroves are close by for a quiet day.' },
    ],
    te: {
      name: 'కాకినాడ', state: 'ఆంధ్రప్రదేశ్', in: 'కాకినాడలో', to: 'కాకినాడకు',
      intro: 'గోదావరి తీరంలోని ఓడరేవు నగరం కాకినాడ. జేఎన్‌టీయూ కాకినాడ, ప్రభుత్వ సర్వజన ఆసుపత్రి, ఓడరేవు, చుట్టూ ఉన్న పరిశ్రమల్లో పని, దగ్గరి పల్లెల్లో సంక్రాంతి కోసం వస్తారు. స్థానిక హోస్ట్ అంటే లాడ్జి కాదు, ఒక ఇంట్లో గది.',
      reasons: [
        { title: 'జేఎన్‌టీయూ కాకినాడ', text: 'జేఎన్‌టీయూ కాకినాడలో పరీక్షలు, అడ్మిషన్లు, కౌన్సెలింగ్ కోసం రాష్ట్రం నలుమూలల నుంచి విద్యార్థులు, తల్లిదండ్రులు ఒకటి రెండు రాత్రులు వస్తారు.' },
        { title: 'ప్రభుత్వ సర్వజన ఆసుపత్రి', text: 'జీజీహెచ్, నగరంలోని ఇతర ఆసుపత్రులు జిల్లా మొత్తానికి సేవ చేస్తాయి; రోగితో వచ్చిన కుటుంబాలకు చాలా రోజులు దగ్గర్లో ఉండే చోటు కావాలి.' },
        { title: 'ఓడరేవు, పరిశ్రమల ఉద్యోగాలు', text: 'ఓడరేవు, కాకినాడ చుట్టూ ఉన్న పరిశ్రమలతో ఇంటర్వ్యూలు, జాయినింగ్ రోజులు, చిన్న పోస్టింగ్‌లు ఉంటాయి. ఎక్కువ కాలానికి చోటు దొరికేదాకా హోస్ట్ తోడుంటారు.' },
        { title: 'తీరంలో సంక్రాంతి', text: 'జనవరిలో కాకినాడ, కోనసీమ చుట్టూ పల్లెల్లో సంక్రాంతి, శుభకార్యాలతో ప్రతి ఇల్లూ నిండిపోతుంది; ప్రశాంతంగా గడపడానికి కోరింగ మడ అడవులు దగ్గర్లోనే.' },
      ],
    },
  },
  {
    slug: 'amalapuram', name: 'Amalapuram', state: 'Andhra Pradesh',
    match: ['Amalapuram'],
    intro: 'Amalapuram is the heart of Konaseema, the green delta between the Godavari’s branches. Sankranti here is famous, family functions bring relatives home all year, and the district offices bring people in for the day. A local host is the easiest way to stay in a town with few hotels.',
    reasons: [
      { kind: 'festival', title: 'Sankranti and Prabhala Theertham', text: 'Konaseema’s Sankranti is one of the region’s biggest, with the Prabhala Theertham at Jaggannathathota on Kanuma drawing crowds from across the delta.' },
      { kind: 'family', title: 'Weddings and family functions', text: 'Weddings and functions bring relatives from Hyderabad, Bengaluru and abroad. A host nearby gives the family room to breathe.' },
      { kind: 'work', title: 'District headquarters', text: 'As the headquarters of Konaseema district, Amalapuram has the offices people come to for certificates, interviews and official work.' },
      { kind: 'travel', title: 'The delta and Antarvedi', text: 'Coconut groves, backwaters and the Antarvedi temple where the Godavari meets the sea are all a short drive away.' },
    ],
    te: {
      name: 'అమలాపురం', state: 'ఆంధ్రప్రదేశ్', in: 'అమలాపురంలో', to: 'అమలాపురానికి',
      intro: 'గోదావరి పాయల మధ్య పచ్చని డెల్టా, కోనసీమకు గుండె అమలాపురం. ఇక్కడి సంక్రాంతి ప్రసిద్ధి; ఏడాది పొడవునా శుభకార్యాలకు బంధువులు వస్తారు; జిల్లా కార్యాలయాల పనికి రోజంతా వస్తారు. హోటళ్లు తక్కువ ఉండే ఊళ్లో స్థానిక హోస్ట్‌తో ఉండటమే తేలిక.',
      reasons: [
        { title: 'సంక్రాంతి, ప్రభల తీర్థం', text: 'కోనసీమ సంక్రాంతి ఈ ప్రాంతంలోనే పెద్దది; కనుమ రోజు జగ్గన్నతోటలో ప్రభల తీర్థానికి డెల్టా అంతటి నుంచి జనం వస్తారు.' },
        { title: 'పెళ్లిళ్లు, శుభకార్యాలు', text: 'పెళ్లిళ్లు, శుభకార్యాలకు హైదరాబాద్, బెంగళూరు, విదేశాల నుంచి బంధువులు వస్తారు. దగ్గర్లో హోస్ట్ ఉంటే కుటుంబానికి కాస్త వెసులుబాటు.' },
        { title: 'జిల్లా కేంద్రం', text: 'కోనసీమ జిల్లా కేంద్రంగా అమలాపురంలో సర్టిఫికెట్లు, ఇంటర్వ్యూలు, అధికారిక పనుల కోసం ప్రజలు వచ్చే కార్యాలయాలు ఉన్నాయి.' },
        { title: 'డెల్టా, అంతర్వేది', text: 'కొబ్బరి తోటలు, కాలువలు, గోదావరి సముద్రంలో కలిసే చోట అంతర్వేది ఆలయం — అన్నీ కొద్ది దూరంలోనే.' },
      ],
    },
  },
  {
    slug: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh',
    match: ['Vijayawada', 'Bezawada'],
    intro: 'Vijayawada is a busy junction on the Krishna. Dasara at the Kanaka Durga temple, hospital visits to the Government General Hospital and AIIMS Mangalagiri nearby, and offices of the capital region bring visitors all year. A local host gives you a quiet room and local knowledge.',
    reasons: [
      { kind: 'festival', title: 'Dasara at Kanaka Durga temple', text: 'Navaratri and Dasara at the Kanaka Durga temple on Indrakeeladri draw huge crowds; hotels near the temple fill up weeks ahead.' },
      { kind: 'hospital', title: 'GGH and AIIMS Mangalagiri', text: 'The Government General Hospital and AIIMS Mangalagiri, a short drive away, treat patients from across the state. Families often need somewhere to stay for days.' },
      { kind: 'exam', title: 'Exams, interviews and the capital region', text: 'Colleges, exam centres and offices of the Amaravati capital region bring people in for an interview or a day of official work.' },
      { kind: 'travel', title: 'A major railway junction', text: 'Vijayawada Junction is one of the country’s busiest stations; a host is handy when a connection means a night in the city.' },
    ],
    te: {
      name: 'విజయవాడ', state: 'ఆంధ్రప్రదేశ్', in: 'విజయవాడలో', to: 'విజయవాడకు',
      intro: 'కృష్ణా ఒడ్డున రద్దీగా ఉండే కూడలి విజయవాడ. కనకదుర్గ గుడిలో దసరా, ప్రభుత్వ సర్వజన ఆసుపత్రి, దగ్గర్లోని ఎయిమ్స్ మంగళగిరి, రాజధాని ప్రాంత కార్యాలయాల పనులతో ఏడాదంతా సందర్శకులు వస్తారు. స్థానిక హోస్ట్ అంటే ప్రశాంతమైన గది, ఊరి సమాచారం.',
      reasons: [
        { title: 'కనకదుర్గ గుడిలో దసరా', text: 'ఇంద్రకీలాద్రిపై కనకదుర్గ గుడిలో నవరాత్రులు, దసరాకు భారీగా భక్తులు వస్తారు; గుడి దగ్గరి హోటళ్లు వారాల ముందే నిండిపోతాయి.' },
        { title: 'జీజీహెచ్, ఎయిమ్స్ మంగళగిరి', text: 'ప్రభుత్వ సర్వజన ఆసుపత్రి, కొద్ది దూరంలోని ఎయిమ్స్ మంగళగిరి రాష్ట్రమంతటి రోగులకు చికిత్స చేస్తాయి. కుటుంబాలకు చాలా రోజులు ఉండే చోటు కావాలి.' },
        { title: 'పరీక్షలు, ఇంటర్వ్యూలు, రాజధాని ప్రాంతం', text: 'కాలేజీలు, పరీక్షా కేంద్రాలు, అమరావతి రాజధాని ప్రాంత కార్యాలయాలకు ఇంటర్వ్యూ కోసమో, అధికారిక పని కోసమో వస్తారు.' },
        { title: 'పెద్ద రైల్వే జంక్షన్', text: 'దేశంలోనే అత్యంత రద్దీ స్టేషన్లలో విజయవాడ జంక్షన్ ఒకటి; కనెక్షన్ కోసం ఒక రాత్రి ఉండాల్సి వస్తే హోస్ట్ ఉపయోగపడతారు.' },
      ],
    },
  },
  {
    slug: 'hyderabad', name: 'Hyderabad', state: 'Telangana',
    match: ['Hyderabad', 'Secunderabad'],
    intro: 'Hyderabad draws people for a job interview in HITEC City, coaching in Ameerpet, a hospital visit, or Ganesh Chaturthi at Khairatabad. A local host means a room in a home and someone who knows which bus or metro gets you there.',
    reasons: [
      { kind: 'work', title: 'Interviews and joining day', text: 'HITEC City and Gachibowli host many of the country’s IT and services offices. Stay near the office for the interview, or for your first weeks while you find a place.' },
      { kind: 'exam', title: 'Coaching and exams', text: 'Ameerpet’s coaching centres and the city’s exam centres bring students for weeks at a time; a host costs less than a hostel and feels like home.' },
      { kind: 'hospital', title: 'Hospital visits', text: 'NIMS, Osmania, Gandhi and many private hospitals treat patients from both Telugu states. Families with a patient often need a room nearby.' },
      { kind: 'festival', title: 'Bonalu, Bathukamma and Ganesh', text: 'Bonalu, Bathukamma and Ganesh Chaturthi, with the giant idol at Khairatabad, are the best time to see the city with people who live there.' },
    ],
    te: {
      name: 'హైదరాబాద్', state: 'తెలంగాణ', in: 'హైదరాబాద్‌లో', to: 'హైదరాబాద్‌కు',
      intro: 'హైటెక్ సిటీలో ఉద్యోగ ఇంటర్వ్యూ, అమీర్‌పేటలో కోచింగ్, ఆసుపత్రి పని, ఖైరతాబాద్ గణేశ్ ఉత్సవం కోసం హైదరాబాద్‌కు వస్తారు. స్థానిక హోస్ట్ అంటే ఒక ఇంట్లో గది, ఏ బస్సు లేదా మెట్రో ఎక్కాలో చెప్పే మనిషి.',
      reasons: [
        { title: 'ఇంటర్వ్యూలు, జాయినింగ్ రోజు', text: 'దేశంలోని ఎన్నో ఐటీ, సేవా సంస్థల కార్యాలయాలు హైటెక్ సిటీ, గచ్చిబౌలిలో ఉన్నాయి. ఇంటర్వ్యూకు ఆఫీసు దగ్గరే ఉండండి, లేదా సొంత చోటు దొరికేదాకా మొదటి వారాలు.' },
        { title: 'కోచింగ్, పరీక్షలు', text: 'అమీర్‌పేట కోచింగ్ సెంటర్లు, నగరంలోని పరీక్షా కేంద్రాలకు విద్యార్థులు వారాల తరబడి వస్తారు; హాస్టల్ కంటే హోస్ట్ చవక, ఇంటిలా ఉంటుంది.' },
        { title: 'ఆసుపత్రి పని', text: 'నిమ్స్, ఉస్మానియా, గాంధీ, ఎన్నో ప్రైవేట్ ఆసుపత్రులు రెండు తెలుగు రాష్ట్రాల రోగులకు చికిత్స చేస్తాయి. రోగితో వచ్చిన కుటుంబాలకు దగ్గర్లో గది కావాలి.' },
        { title: 'బోనాలు, బతుకమ్మ, గణేశ్', text: 'బోనాలు, బతుకమ్మ, ఖైరతాబాద్ భారీ విగ్రహంతో గణేశ్ చతుర్థి — నగరాన్ని ఇక్కడ ఉండేవాళ్లతో కలిసి చూడటానికి ఇదే మంచి సమయం.' },
      ],
    },
  },
];

/**
 * A city in the reader's language: name, state, "in <city>" and "to <city>", intro and reasons. Telugu keeps its own
 * forms per city (హైదరాబాద్‌లో, రాజమహేంద్రవరానికి), so nothing is glued on; reasons keep the English `kind` for icons.
 */
export const cityIn = (c, language) => (language === 'te' && c.te
  ? { ...c.te, reasons: c.reasons.map((r, i) => ({ ...r, ...c.te.reasons[i] })) }
  : { name: c.name, state: c.state, in: `in ${c.name}`, to: `to ${c.name}`, intro: c.intro, reasons: c.reasons });

// However the address is typed: /stay/Rajahmundry, /stay/RAJAMAHENDRAVARAM, /stay/bezawada... (letters only, any case,
// the city's other names too). The page then moves to the one standard address, /stay/<slug>.
const letters = (s) => (s || '').toLowerCase().replace(/[^a-z]/g, '');
export const cityBySlug = (slug) => CITIES.find((c) => c.slug === letters(slug) || c.match.some((m) => letters(m) === letters(slug)));

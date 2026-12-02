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
  },
];

// However the address is typed: /stay/Rajahmundry, /stay/RAJAMAHENDRAVARAM, /stay/bezawada... (letters only, any case,
// the city's other names too). The page then moves to the one standard address, /stay/<slug>.
const letters = (s) => (s || '').toLowerCase().replace(/[^a-z]/g, '');
export const cityBySlug = (slug) => CITIES.find((c) => c.slug === letters(slug) || c.match.some((m) => letters(m) === letters(slug)));

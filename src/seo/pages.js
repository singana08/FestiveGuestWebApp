// The site's public, indexable pages: one place for what search engines and link previews see of each.
// Pages read it at runtime (useSEO); vite.config.js reads it at build time to give each page its own HTML (title,
// description, canonical, preview tags, and a short text summary for crawlers that don't run JavaScript), and to
// write the sitemap. Plain JS, no React, so the build can import it.
import { CITIES } from './cities.js';

export const SITE_URL = 'https://www.festiveguest.com';
export const SITE_NAME = 'FestiveGuest';
export const DEFAULT_DESCRIPTION = 'Need a temporary stay in a new city for an exam, interview, hospital visit or festival? Stay with a verified local host, like a homestay with locals. Free to join.';
export const DEFAULT_IMAGE = {
  url: `${SITE_URL}/assets/og-festiveguest.jpg`, width: 1200, height: 630,
  alt: 'FestiveGuest: find a trusted local host anywhere in India',
};
export const fullTitle = (title) => (title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Find a Local Host`);

// path -> { file, label (for the summary's links), title, description, heading, text, lang, image, head }
export const PAGES = {
  '/': {
    file: 'index.html', label: 'Home',
    // what people search for: "temporary stay in <city>", "homestay <city>", "stay with locals"
    title: 'Temporary Stays with Local Hosts in India',
    description: DEFAULT_DESCRIPTION,
    heading: 'Temporary stays with local hosts, anywhere in India',
    text: [
      'Need a temporary stay in a new city for an interview, an exam, a hospital visit, a new job or a festival? FestiveGuest lets you stay with locals: a room in a local host’s home, or someone who knows the way around.',
      'Hosts are members like you, with phone-verified profiles, reviews from stays both people confirmed, and safety tools built in. FestiveGuest is free during our launch: no subscription, no fees.',
    ],
  },
  '/sankranti': {
    file: 'sankranti.html', label: 'Sankranti', lang: 'te',
    title: 'ఇంకొకరికి చోటు — ఈ సంక్రాంతి, గోదావరి ఇళ్లలో',
    description: 'సంక్రాంతి అంటేనే ఇంటికి రావడం. గోదావరి కుటుంబాలు ఇంకొకరికి చోటు చేస్తున్నాయి. One more at the table: host a guest, or find a home for Sankranti.',
    heading: 'ఇంకొకరికి చోటు — ఈ సంక్రాంతి, గోదావరి ఇళ్లలో',
    text: [
      'సంక్రాంతి అంటేనే ఇంటికి రావడం: భోగి మంటలు, ముగ్గులు, పిండి వంటలు, గాలిపటాలు, కనుమ. గోదావరి కుటుంబాలు పండుగకు ఇంకొకరికి చోటు చేస్తున్నాయి.',
      'One more at the table: Godavari families are making room for a guest this Sankranti. Join as a host, or find a home for the festival.',
    ],
    image: { url: `${SITE_URL}/assets/og-sankranti.jpg`, width: 1199, height: 629, alt: 'Sankranti in Godavari homes' },
    // the headings' serif starts loading with the page, while the start-up loader still shows
    head: ['<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+Telugu:wght@500;700&display=swap" />'],
  },
  '/help': {
    file: 'help.html', label: 'Help',
    title: 'Help & Support',
    description: 'Get help using FestiveGuest to find or become a trusted local host in India — registration, safety, your account and more.',
    heading: 'Help and support',
    text: ['Answers on joining FestiveGuest, finding or becoming a local host, staying safe, and managing your account, with a way to reach the team.'],
  },
  '/safety-guidelines': {
    file: 'safety-guidelines.html', label: 'Safety guidelines',
    title: 'Safety Guidelines',
    description: 'Safety guidelines for staying with or becoming a trusted local host in India — verification, best practices, and guest safety tips.',
    heading: 'Safety guidelines',
    text: ['How to stay with, or host, someone you met on FestiveGuest safely: verification, chatting inside the app, meeting in public first, never paying outside the app, and reporting or blocking.'],
  },
  '/privacy-policy': {
    file: 'privacy-policy.html', label: 'Privacy policy',
    title: 'Privacy Policy',
    description: "How FestiveGuest, India's trusted local host platform, collects, uses, and protects your data.",
    heading: 'Privacy policy',
  },
  '/terms-of-service': {
    file: 'terms-of-service.html', label: 'Terms of service',
    title: 'Terms of Service',
    description: 'Terms and conditions for using FestiveGuest, the trusted local host platform for travellers across India.',
    heading: 'Terms of service',
  },
  '/login': {
    file: 'login.html', label: 'Log in',
    title: 'Log In',
    description: 'Log in to FestiveGuest to connect with a trusted local host in India, or manage your host profile.',
    heading: 'Log in to FestiveGuest',
  },
  // /stay/<city>: one per city in src/seo/cities.js
  ...Object.fromEntries(CITIES.map((c) => [`/stay/${c.slug}`, {
    file: `stay-${c.slug}.html`, label: `Stay in ${c.name}`,
    title: `Temporary Stay in ${c.name} with a Local Host`,
    description: `Need a temporary stay in ${c.name} for an exam, interview, hospital visit or festival? Stay with a verified local host in a home nearby. Free to join FestiveGuest.`,
    heading: `Temporary stay in ${c.name}, with a local host`,
    text: [c.intro, ...c.reasons.map((r) => `${r.title}: ${r.text}`)],
  }])),
};

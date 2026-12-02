// The /sankranti backdrop: real photographs of a Godavari Sankranti, from Wikimedia Commons. Their licences (CC BY-SA)
// allow use on the site with a credit, which the page shows for the photo on screen and, in full, at its foot.
// No recognisable faces: people appear only far away or from behind (identifiable people would need their consent).
// `card` is the side a chapter's words sit on, the side the photo leaves free.
// Self-hosted copies (public/assets/sankranti-<scene>-<width>.webp, 960/1280/1920 wide, resized from the Commons files;
// metadata stripped); `page` is each photo's Commons page, for the credit.

export const SCENES = {
  godavari: { pos: '50% 50%', by: 'Hariya1234', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Rail-Road_bridge_Godavari.JPG' },
  bhogi: { pos: '40% 50%', card: 'right', by: 'Avinashpothineni', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bhogi_flame.jpg' },
  pindi: { pos: '42% 60%', card: 'right', by: 'Siddharthabandi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Traditional_earthen_stove_used_for_preparing_Athreyapuram_Pootharekulu_in_Athreyapuram,_Andhra_Pradesh_05.jpg' },
  panta: { pos: '50% 60%', card: 'left', by: 'Praveen_Illa', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Rice_field_2.jpg' },
  kites: { pos: '50% 35%', card: 'left', by: 'Chandu Saragadam', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kite_Festival_in_RK_beach.jpg' },
  kanuma: { pos: '30% 55%', card: 'right', by: 'Siddharthabandi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Devotees_carrying_Prabalu_through_paddy_fields_during_Sankranti_in_Korlagunta_04.jpg' },
  join: { pos: '50% 45%', by: 'PagillaVijay', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:People_with_devotion_carrying_prabhalu_at_korlagunta,_Konaseema,_Andhra_Pradesh.jpg' },
};
// Muggulu, Haridasulu and Gangireddulu wait for better photographs (their words are in sankrantiCopy.js): add a scene
// here, with its photo in public/assets/, and the chapter appears.
export const SCENE_ORDER = ['godavari', 'bhogi', 'pindi', 'panta', 'kites', 'kanuma', 'join'];
export const sceneSrc = (key, w) => `/assets/sankranti-${key}-${w}.webp`;
// the licences' own pages: a credit must link the licence, not only name it
export const LICENCE_URL = {
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};

// The Sankranti film as a cinematic video (shot list: the "Sankranti film prompts" brief).
// Until the edited film is delivered `ready` is false, and the page has no film section.
// To go live: put the encoded files in public/assets/ (names below; /assets/ is served as files by the host, never
// rewritten to the app) and set ready: true. Encode for the web:
//   sankranti-film-720.webm  AV1, 1280×720, ~1–1.5 MB     ffmpeg -i film.mp4 -vf scale=1280:-2 -c:v libsvtav1 -crf 38 -an sankranti-film-720.webm
//   sankranti-film-720.mp4   H.264, 1280×720, fallback      ffmpeg -i film.mp4 -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -movflags +faststart -an sankranti-film-720.mp4
//   sankranti-film-480.mp4   H.264, 854×480, slow networks  ffmpeg -i film.mp4 -vf scale=854:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart -an sankranti-film-480.mp4
//   sankranti-film-poster.jpg  the first frame, ~40 KB      ffmpeg -i film.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 sankranti-film-poster.jpg
export const SANKRANTI_VIDEO = {
  ready: false,
  sources: [
    { src: '/assets/sankranti-film-720.webm', type: 'video/webm; codecs="av01.0.05M.08"' },
    { src: '/assets/sankranti-film-720.mp4', type: 'video/mp4' },
  ],
  small: [{ src: '/assets/sankranti-film-480.mp4', type: 'video/mp4' }],
  poster: '/assets/sankranti-film-poster.jpg',
  cues: [0, 3, 6, 9, 12], // seconds where each caption starts (shots 1–5)
  emblemFor: 3, // the last seconds of the film, over which the gold emblem draws itself
};

import { useEffect } from 'react';

// Fraunces, the headings' serif on My trips and the review page; loaded only by the pages that use it.
const HREF = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap';

export default function useSerifFont() {
  useEffect(() => {
    if (document.getElementById('font-fraunces')) return;
    document.head.appendChild(Object.assign(document.createElement('link'), { id: 'font-fraunces', rel: 'stylesheet', href: HREF }));
  }, []);
}

import { useEffect, useState } from 'react';

// The start-up and page loaders are opaque: until they're gone nobody can see a film, so it mustn't start yet.
const COVERS = '#boot, .fb-loading';

/**
 * True while someone can actually see the element: at least 35% on screen, the tab visible, and no loader over it.
 * Films play only while this holds, so nobody misses their start and nothing runs unseen.
 */
export default function useWatchable(ref) {
  const [inView, setInView] = useState(false);
  const [pageShown, setPageShown] = useState(() => !document.hidden);
  const [uncovered, setUncovered] = useState(() => !document.querySelector(COVERS));

  useEffect(() => {
    if (uncovered) return undefined;
    const id = setInterval(() => { if (!document.querySelector(COVERS)) setUncovered(true); }, 120);
    return () => clearInterval(id);
  }, [uncovered]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const onVisibility = () => setPageShown(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [ref]);

  return inView && pageShown && uncovered;
}

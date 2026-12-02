import { useState } from 'react';
import { SCENES, SCENE_ORDER, sceneSrc } from './sankrantiScenes';

// sparks rising from the Bhogi fire (CSS only; spread and timed by index, so they never line up)
const EMBERS = Array.from({ length: 26 }, (_, i) => ({
  left: `${26 + ((i * 37) % 26)}%`, delay: `${((i * 0.77) % 7).toFixed(2)}s`, dur: `${(5.5 + (i % 5) * 0.9).toFixed(1)}s`, size: 2 + (i % 3),
}));

/**
 * The page's fixed, full-screen backdrop: the photo of the chapter being read, always drifting slowly (so the page
 * feels alive while it scrolls), crossfading to the next chapter's photo as you reach it. Each photo is fetched just
 * before it's needed, and only shown once it has loaded, so nothing ever appears half-drawn.
 */
export default function SankrantiBackdrop({ active, creditLabel }) {
  const idx = Math.max(0, SCENE_ORDER.indexOf(active));
  const [reached, setReached] = useState(0);
  if (idx > reached) setReached(idx);
  const [ready, setReady] = useState(() => new Set());
  const [shown, setShown] = useState(SCENE_ORDER[0]);
  if (ready.has(active) && shown !== active) setShown(active);
  const loaded = (k) => setReady((r) => (r.has(k) ? r : new Set(r).add(k)));
  const s = SCENES[shown];

  return (
    <>
      <div className="sk-backdrop" data-scene={shown} aria-hidden="true">
        {SCENE_ORDER.slice(0, reached + 2).map((k, i) => {
          const sc = SCENES[k];
          return (
            <img
              key={k}
              className={`sk-scene${k === shown ? ' is-on' : ''}`}
              src={sceneSrc(k, 1280)}
              srcSet={[960, 1280, 1920].map((w) => `${sceneSrc(k, w)} ${w}w`).join(', ')}
              sizes="100vw"
              alt=""
              decoding="async"
              fetchPriority={i === 0 ? 'high' : 'low'}
              style={{ objectPosition: sc.pos }}
              // decode it now, while it's still hidden, so the crossfade never waits on it
              onLoad={(e) => { const im = e.currentTarget; (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => loaded(k)); }}
            />
          );
        })}
        {shown === 'bhogi' && (
          <div className="sk-embers">
            {EMBERS.map((e, i) => <i key={i} style={{ left: e.left, animationDelay: e.delay, animationDuration: e.dur, width: e.size, height: e.size }} />)}
          </div>
        )}
        <div className="sk-shade" />
      </div>
      <a className="sk-credit" data-scene={shown} href={s.page} target="_blank" rel="noopener noreferrer">{creditLabel}: {s.by} · {s.license}</a>
    </>
  );
}

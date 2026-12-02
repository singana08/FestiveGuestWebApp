import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Emblem } from './Figures';
import useWatchable from './useWatchable';
import './SankrantiFilm.css';

/*
 * The Sankranti film as a cinematic video, played the production way:
 * - the poster shows at once, so the box is never blank;
 * - it starts from the first frame, and only once the browser can play it through without stalling;
 * - slow connections (2G/3G) get the 480p file; Data Saver or reduced motion: the poster, with a Play button;
 * - it plays only while watchable (on screen, tab visible, no loader over it) and loops seamlessly;
 * - captions are real text over it, timed to the shots; the gold emblem draws itself over the last seconds.
 */
const SLOW = ['slow-2g', '2g', '3g'];

export default function SankrantiVideo({ copy, video }) {
  const c = copy;
  const ref = useRef(null);
  const videoRef = useRef(null);
  const reduce = useReducedMotion();
  const [net] = useState(() => navigator.connection || {});
  const autoplay = !reduce && !net.saveData;
  const sources = SLOW.includes(net.effectiveType) ? video.small : video.sources;

  const [wanted, setWanted] = useState(autoplay);
  const [canPlay, setCanPlay] = useState(false);
  const [duration, setDuration] = useState(0);
  const [scene, setScene] = useState(0);
  const watchable = useWatchable(ref);
  const time = useMotionValue(0);

  // Load only once someone wants it (no download for Data Saver until they press Play).
  const preload = wanted ? 'auto' : 'none';

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    if (!(wanted && watchable)) { v.pause(); return undefined; }
    const go = () => v.play().catch(() => setWanted(false)); // a browser that refuses autoplay keeps the poster and Play
    if (canPlay || v.readyState >= 4) { go(); return undefined; }
    // Some browsers (iOS Safari on mobile data) only buffer once asked to play: never wait for ever.
    const id = setTimeout(go, 2500);
    return () => clearTimeout(id);
  }, [wanted, watchable, canPlay]);

  // Follow the video's clock every frame while it plays (for the captions and the emblem).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    let id = 0;
    const tick = () => {
      time.set(v.currentTime);
      let i = 0;
      video.cues.forEach((cue, k) => { if (v.currentTime >= cue) i = k; });
      setScene(i);
      id = v.requestVideoFrameCallback ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
    };
    const cancel = () => { if (v.cancelVideoFrameCallback && id) v.cancelVideoFrameCallback(id); else cancelAnimationFrame(id); id = 0; };
    const start = () => { cancel(); tick(); };
    v.addEventListener('play', start);
    v.addEventListener('pause', cancel);
    v.addEventListener('seeked', tick);
    return () => { cancel(); v.removeEventListener('play', start); v.removeEventListener('pause', cancel); v.removeEventListener('seeked', tick); };
  }, [time, video.cues]);

  const end = duration || 15;
  const from = end - video.emblemFor;
  const k = useTransform(time, [from + 0.2, end - 0.4], [0, 1]);
  const warm = useTransform(time, [end - 0.9, end - 0.3], [0, 1]);
  const veil = useTransform(time, [from, from + 0.6, end - 0.25, end], [0, 1, 1, 0]);

  const replay = () => {
    const v = videoRef.current;
    if (v) v.currentTime = 0;
    setWanted(true);
  };
  const waiting = wanted && watchable && !canPlay;

  return (
    <div ref={ref} className="fs-wrap">
      <div className="fs-film fs-video" role="img" aria-label={c.label}>
        <video
          ref={videoRef}
          className="fs-video-el"
          poster={video.poster}
          muted
          playsInline
          loop
          preload={preload}
          aria-hidden="true"
          onLoadedMetadata={(e) => { e.currentTarget.currentTime = 0; setDuration(e.currentTarget.duration || 0); }}
          onCanPlayThrough={() => setCanPlay(true)}
        >
          {sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
        <motion.div className="fs-layer fs-veil" style={{ opacity: veil }}><Emblem k={k} gold warm={warm} muggu /></motion.div>
        <span className="fs-title" aria-hidden="true">{c.title}</span>
        {waiting && <span className="fs-loading" aria-hidden="true">{c.loading}</span>}
      </div>
      <div className="fs-bar">
        <div className="fs-caption" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.span key={scene} className="fs-caption-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <span className="fs-index">{String(scene + 1).padStart(2, '0')}<small> / {String(video.cues.length).padStart(2, '0')}</small></span>
              {c.captions[scene]}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="fs-controls">
          <button type="button" onClick={() => setWanted((w) => !w)} aria-label={wanted ? c.pause : c.play} title={wanted ? c.pause : c.play}>{wanted ? <Pause size={14} /> : <Play size={14} />}</button>
          <button type="button" onClick={replay} aria-label={c.replay} title={c.replay}><RotateCcw size={14} /></button>
        </div>
      </div>
    </div>
  );
}

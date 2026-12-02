import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, easeInOut, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { BadgeCheck, CalendarDays, MapPin, Pause, Play, RotateCcw, Users } from 'lucide-react';
import { Emblem, Person, Tower } from './Figures';
import useWatchable from './useWatchable';
import './SankrantiFilm.css';
import '../../styles/Story.css';
import './SankrantiTale.css';

/*
 * The landing page's Sankranti story, told in pictures (30 s, looping). Four friends in Hyderabad want Sankranti in
 * the Godavari villages but know no one there; Kiran posts their trip on FestiveGuest, a family near Rajahmundry makes
 * room, an overnight bus crosses the Godavari at dawn, and the morning is kites, a muggu and the Pongal pot. Then the
 * emblem. One clock (seconds) drives every part: it plays only while watchable, and pauses and replays cleanly.
 * Reduced motion: it waits on the festival frame, with Play. Its words come from sankrantiCopy.tale.
 */
const W = 1000, H = 562, G = 478; // the picture's units; G is the ground line
const CUES = [0, 4, 8, 12.5, 17, 21.5, 26.5]; // where each shot starts, in seconds
const END = 30;
const STILL = 25; // the festival, shown before Play under reduced motion
const EASE = [0.22, 1, 0.36, 1];
const sceneAt = (v) => CUES.reduce((i, cue, k) => (v >= cue ? k : i), 0);
const at = (x, y, w) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, ...(w ? { width: `${w}%` } : {}) });
const pad = (n) => String(n).padStart(2, '0');
const useSpan = (t, a, b, from = 0, to = 1) => useTransform(t, [a, b], [from, to]);
const useBlip = (t, a, b, c, d) => useTransform(t, [a, b, c, d], [0, 1, 1, 0]);
const bezier = (a, m, b) => (s) => (1 - s) ** 2 * a + 2 * (1 - s) * s * m + s * s * b;

const FRIENDS = ['#ff7a1a', '#8b6cff', '#ff4f8b', '#38bdf8'];
const SKYLINE = [[14, 40, 122], [58, 50, 176], [112, 38, 140], [154, 56, 212], [316, 42, 158]];
const STARS = [[60, 50], [150, 110], [240, 36], [330, 90], [420, 28], [500, 76], [590, 40], [660, 116], [740, 56], [820, 30], [900, 92], [960, 46], [390, 170], [560, 190]];
const SPANS = [[372, 448], [448, 520], [520, 592], [592, 668]]; // the Godavari arch bridge
const WAVES = [[412, 506], [486, 520], [566, 508], [442, 540], [532, 548], [604, 532]];
const SIGNAL = { x: bezier(170, 510, 846), y: bezier(392, 150, 392) };

// a muggu seen on the ground (flattened), drawn as one line
const MUGGU = (() => {
  const f = 0.34, r = 30, d = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const p = (ang, rad) => `${(Math.cos(ang) * rad).toFixed(1)} ${(Math.sin(ang) * rad * f).toFixed(1)}`;
    d.push(`M0 0 Q${p(a - 0.4, r * 1.15)} ${p(a, r)} Q${p(a + 0.4, r * 1.15)} 0 0`);
  }
  return d.join(' ');
})();
const MUGGU_DOTS = Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * Math.PI * 2; return [Math.cos(a) * 24, Math.sin(a) * 24 * 0.34]; });

// ── the picture's parts ──

const Charminar = ({ x }) => (
  <g className="tl-charminar">
    <rect x={x + 6} y={414} width={68} height={G - 414} />
    <path d={`M${x + 24} ${G} V446 a16 16 0 0 1 32 0 V${G} Z`} className="tl-arch" />
    <rect x={x + 2} y={404} width={76} height={10} rx={1.5} />
    <rect x={x + 14} y={392} width={52} height={12} rx={1.5} />
    {[x, x + 72].map((m) => (
      <g key={m}>
        <rect x={m} y={366} width={8} height={G - 366} rx={2} />
        <circle cx={m + 4} cy={364} r={6.5} />
        <path d={`M${m + 4} 357 V348`} className="tl-finial" />
      </g>
    ))}
  </g>
);

const Bridge = () => (
  <g>
    {[448, 520, 592].map((x) => <rect key={x} x={x - 4} y={480} width={8} height={H - 480} className="tl-pier" />)}
    {SPANS.map(([a, b]) => (
      <g key={a}>
        <path d={`M${a} 472 Q${(a + b) / 2} 392 ${b} 472`} className="tl-arc" />
        {[0.25, 0.5, 0.75].map((s) => <path key={s} d={`M${a + (b - a) * s} ${472 - 160 * s * (1 - s)} V472`} className="tl-hanger" />)}
      </g>
    ))}
    <rect x={366} y={472} width={308} height={8} rx={2} className="tl-deck" />
  </g>
);

const Palm = ({ x, h }) => {
  const top = G - h;
  return (
    <g>
      <path d={`M${x} ${G} Q${x + 9} ${G - h / 2} ${x + 3} ${top}`} className="tl-trunk" />
      <g className="tl-fronds">
        {['q-16 -8 -34 6', 'q16 -8 34 6', 'q-12 -16 -28 -14', 'q12 -16 28 -14', 'q-2 -14 4 -24'].map((q) => <path key={q} d={`M${x + 3} ${top} ${q}`} />)}
      </g>
    </g>
  );
};

/** A Godavari village home: tiled roof, mango-leaf toran over the door; `lit` lights the door and window. */
const VillageHouse = ({ x, lit }) => (
  <g>
    <rect x={x} y={G - 56} width={90} height={56} rx={2} className="tl-wall" />
    <path d={`M${x - 10} ${G - 54} L${x + 45} ${G - 92} L${x + 100} ${G - 54} Z`} className="tl-roof" />
    <path d={`M${x + 6} ${G - 60} L${x + 45} ${G - 85} L${x + 84} ${G - 60} M${x + 20} ${G - 57} L${x + 45} ${G - 74} L${x + 70} ${G - 57}`} className="tl-tiles" />
    <rect x={x + 36} y={G - 38} width={18} height={38} rx={2} className="tl-door" />
    <rect x={x + 10} y={G - 40} width={15} height={12} rx={2} className="tl-door" />
    <motion.g style={{ opacity: lit }} fill="#ffc163">
      <rect x={x + 36} y={G - 38} width={18} height={38} rx={2} />
      <rect x={x + 10} y={G - 40} width={15} height={12} rx={2} />
    </motion.g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 33 + i * 6} ${G - 43} l3 6 l3 -6 Z`} fill="#3fae2a" />)}
  </g>
);

const Kite = ({ x, y, color, s = 1, delay = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="tl-sway" style={{ animationDelay: `${delay}s` }}>
      <path d="M0 -17 L13 0 L0 17 L-13 0 Z" fill={color} />
      <path d="M0 -17 V17 M-13 0 H13" className="tl-kite-ribs" />
      <path d="M0 17 q5 6 0 12 q-5 6 0 12" stroke={color} className="tl-kite-tail" />
    </g>
  </g>
);

/** The overnight bus, its front at (0, 0) on the road. */
const Bus = () => (
  <g>
    <path d="M2 -14 L64 -28 L64 0 Z" fill="url(#tl-beam)" />
    <rect x={-72} y={-32} width={74} height={26} rx={6} fill="#ff7a1a" />
    <rect x={-67} y={-28} width={52} height={10} rx={2} fill="#ffe3bf" />
    <path d="M-54 -28 V-18 M-41 -28 V-18 M-28 -28 V-18" stroke="#ff7a1a" strokeWidth={2} />
    <rect x={-10} y={-28} width={9} height={14} rx={2} fill="#ffe3bf" />
    <rect x={-72} y={-13} width={74} height={3} fill="#c2410c" />
    <circle cx={-55} cy={-5} r={5.5} className="tl-wheel" />
    <circle cx={-14} cy={-5} r={5.5} className="tl-wheel" />
  </g>
);

/** The Pongal pot on its three stones, boiling over (boil 0 → 1) — the festival's own sign of plenty. */
const PongalPot = ({ x, boil, boilOn }) => (
  <g>
    <g className="tl-fire">
      <path d={`M${x - 20} ${G} q4 -13 8 -15 q3 4 4 15 Z M${x + 20} ${G} q-4 -13 -8 -15 q-3 4 -4 15 Z`} fill="#ff7a1a" />
      <path d={`M${x - 5} ${G} q3 -9 5 -11 q2 2 5 11 Z`} fill="#ffc163" />
    </g>
    {[-16, -3, 10].map((d) => <rect key={d} x={x + d} y={G - 7} width={7} height={7} rx={2} fill="#4a3b52" />)}
    <path d={`M${x - 14} ${G - 7} C${x - 23} ${G - 22} ${x - 15} ${G - 40} ${x - 7} ${G - 40} H${x + 7} C${x + 15} ${G - 40} ${x + 23} ${G - 22} ${x + 14} ${G - 7} Z`} fill="#b5562b" />
    <rect x={x - 9} y={G - 45} width={18} height={6} rx={2} fill="#9a4522" />
    <path d={`M${x - 15} ${G - 26} H${x + 15}`} stroke="#ffc163" strokeWidth={2.2} />
    <path d={`M${x - 6} ${G - 41} l-7 -9 M${x + 6} ${G - 41} l7 -9`} stroke="#3fae2a" strokeWidth={2.5} strokeLinecap="round" />
    <motion.g style={{ scale: boil, opacity: boilOn }} fill="#fff7f0">
      <circle cx={x - 4} cy={G - 47} r={5} /><circle cx={x + 4} cy={G - 49} r={6} /><circle cx={x + 10} cy={G - 44} r={3.5} />
      <path d={`M${x + 9} ${G - 42} q3 6 1 12 q-2 3 -3 0 Z M${x - 8} ${G - 44} q-3 5 -2 10 q2 2 3 -1 Z`} />
    </motion.g>
  </g>
);

// ── the film ──

export default function SankrantiTale({ copy: c }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const watchable = useWatchable(ref);
  const [playing, setPlaying] = useState(!reduce);
  const [run, setRun] = useState(0);
  const restart = useRef(false);
  const t = useMotionValue(reduce ? STILL : 0);
  const [scene, setScene] = useState(() => sceneAt(t.get()));
  useMotionValueEvent(t, 'change', (v) => setScene(sceneAt(v)));

  // The clock: runs only while playing and watchable, loops, and resumes where it stopped.
  useEffect(() => {
    if (!(playing && watchable)) return undefined;
    let ctl;
    const go = () => {
      if (restart.current || t.get() >= END) { restart.current = false; t.set(0); }
      ctl = animate(t, END, { duration: END - t.get(), ease: 'linear', onComplete: go });
    };
    go();
    return () => ctl?.stop();
  }, [playing, watchable, run, t]);
  const replay = () => { restart.current = true; setPlaying(true); setRun((n) => n + 1); };

  // shot 1–2: Hyderabad, the wish, the worry
  const note = useBlip(t, 0.5, 1, 7.5, 7.9);
  const dream = useBlip(t, 1.4, 1.9, 3.7, 4.1);
  const worry = useBlip(t, 4.3, 4.8, 7.6, 8);
  const lodges = useBlip(t, 5, 5.5, 7.6, 8);
  // shot 3: Kiran posts the trip, and it reaches the hosts there
  const card = useBlip(t, 8.1, 8.5, 12, 12.4);
  const cardScale = useSpan(t, 11.9, 12.4, 1, 0.6);
  const rows = [useSpan(t, 8.8, 9.1), useSpan(t, 9.4, 9.7), useSpan(t, 10, 10.3), useSpan(t, 10.6, 10.9)];
  const press = useTransform(t, [11.2, 11.4, 11.6], [1, 0.9, 1]);
  const glow = useSpan(t, 11.2, 11.5);
  const sig = useSpan(t, 12, 12.9);
  const sigOn = useBlip(t, 11.95, 12.05, 12.85, 13);
  const sx = useTransform(sig, SIGNAL.x);
  const sy = useTransform(sig, SIGNAL.y);
  // shot 4: a family there says come
  const host = useSpan(t, 12.7, 13.1);
  const reply = useBlip(t, 13.3, 13.8, 16.6, 17);
  // shot 5: the overnight bus, the Godavari at dawn
  const leave = useSpan(t, 17, 17.5, 1, 0);
  const busX = useTransform(t, [17.6, 20.9], [250, 790], { ease: easeInOut });
  const bus = useBlip(t, 17.4, 17.8, 20.7, 21.1);
  const km = useBlip(t, 17.8, 18.3, 20.5, 21);
  const dawn = useSpan(t, 17, 20.5);
  const sunY = useSpan(t, 18.5, 21.5, 0, -96);
  const stars = useSpan(t, 17, 19, 1, 0);
  const labels = useSpan(t, 21, 21.6, 1, 0);
  // shot 6: into the village; kites, the muggu, the pot boils over
  const zoom = useTransform(t, [21.2, 23.2], [1, 2.15], { ease: easeInOut });
  const arrive = useSpan(t, 21.4, 21.9);
  const kites = useSpan(t, 22, 22.6);
  const kitesY = useTransform(t, [22, 23.6], [70, 0], { ease: easeInOut });
  const strings = useSpan(t, 23.4, 23.9);
  const muggu = useSpan(t, 22.6, 24.6);
  const dots = useSpan(t, 24.2, 24.8);
  const boil = useSpan(t, 23.8, 24.6, 0.2, 1);
  const boilOn = useSpan(t, 23.8, 24);
  // shot 7: the emblem
  const veil = useTransform(t, [26.5, 27.1, 29.5, 30], [0, 1, 1, 0]);
  const k = useSpan(t, 26.9, 29.2);
  const warm = useSpan(t, 28.6, 29.2);
  const burst = useSpan(t, 28.9, 29.6);
  const world = useSpan(t, 29.2, 29.8, 1, 0);

  return (
    <div ref={ref} className="fs-wrap tl st">
      <div className="fs-film" role="img" aria-label={c.label}>
        <motion.div className="tl-world" style={{ scale: zoom, opacity: world }}>
          <svg className="tl-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <defs>
              <linearGradient id="tl-dawn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2c2468" /><stop offset="0.6" stopColor="#b4567c" /><stop offset="1" stopColor="#ffb06a" />
              </linearGradient>
              <linearGradient id="tl-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b3f78" /><stop offset="1" stopColor="#121a3a" /></linearGradient>
              <linearGradient id="tl-water-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,176,106,0.55)" /><stop offset="1" stopColor="rgba(255,176,106,0)" /></linearGradient>
              <radialGradient id="tl-sun"><stop offset="0" stopColor="#fff1c9" /><stop offset="0.35" stopColor="#ffc163" /><stop offset="1" stopColor="rgba(255,160,80,0)" /></radialGradient>
              <radialGradient id="tl-dot"><stop offset="0" stopColor="#fff7f0" /><stop offset="0.45" stopColor="#ffc163" /><stop offset="1" stopColor="rgba(255,193,99,0)" /></radialGradient>
              <linearGradient id="tl-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(255,230,170,0.6)" /><stop offset="1" stopColor="rgba(255,230,170,0)" /></linearGradient>
              <linearGradient id="tl-route" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb347" /><stop offset="0.55" stopColor="#ff6b35" /><stop offset="1" stopColor="#5cb83a" /></linearGradient>
            </defs>

            <motion.rect width={W} height={G} fill="url(#tl-dawn)" style={{ opacity: dawn }} />
            <motion.circle cx={930} cy={470} r={64} fill="url(#tl-sun)" style={{ y: sunY, opacity: dawn }} />
            <motion.g className="st-stars" style={{ opacity: stars }}>{STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} style={{ animationDelay: `${(i % 5) * 0.7}s` }} />)}</motion.g>

            {SKYLINE.map(([x, w, h]) => <Tower key={x} x={x} w={w} h={h} base={G} />)}
            <Charminar x={226} />
            <Palm x={672} h={120} />
            <VillageHouse x={872} lit={host} />

            <rect x={386} y={490} width={268} height={H - 490} fill="url(#tl-water)" />
            <motion.rect x={386} y={490} width={268} height={H - 490} fill="url(#tl-water-dawn)" style={{ opacity: dawn }} />
            <g className="tl-waves">{WAVES.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y} h26`} />)}</g>
            <path d={`M0 ${G} H386 L406 ${H} H0 Z`} className="tl-land" />
            <path d={`M634 ${H} L654 ${G} H${W} V${H} Z`} className="tl-land" />
            <Bridge />

            <motion.path d={`M170 392 Q510 150 846 392`} className="tl-signal" style={{ pathLength: sig, opacity: sigOn }} />
            <motion.circle r={13} fill="url(#tl-dot)" style={{ x: sx, y: sy, opacity: sigOn }} />

            <motion.g style={{ opacity: labels }}>
              <text x={190} y={522} className="st-label">{c.city}</text>
              <text x={866} y={522} className="st-label">{c.village}</text>
            </motion.g>
            <motion.text x={520} y={372} className="st-label st-km" style={{ opacity: km }}>{c.distance}</motion.text>

            <motion.g style={{ opacity: leave }}>
              {FRIENDS.map((color, i) => <g key={color} transform={`translate(${86 + i * 30} ${G})`}><Person color={color} phone={i === 0} /></g>)}
            </motion.g>
            <motion.g style={{ x: busX, y: 476, opacity: bus }}><Bus /></motion.g>

            <g transform={`translate(846 ${G})`}><motion.g style={{ scale: host }}><Person color="#3fae2a" arm="wave" /></motion.g></g>
            <motion.g style={{ opacity: arrive }}>
              <g transform={`translate(868 ${G}) scale(0.72)`}><Person color="#86d957" arm="wave" /></g>
              {FRIENDS.map((color, i) => <g key={color} transform={`translate(${700 + i * 34} ${G})`}><Person color={color} arm={i % 2 ? 'wave' : 'reach'} /></g>)}
            </motion.g>

            <motion.g style={{ opacity: strings }}>
              <path d="M722 422 L745 336 M790 422 L818 312" className="tl-string" />
            </motion.g>
            <motion.g style={{ opacity: kites, y: kitesY }}>
              <Kite x={745} y={336} color="#ffc163" />
              <Kite x={818} y={312} color="#ff4f8b" delay={-0.9} />
              <Kite x={630} y={344} color="#38bdf8" s={0.8} delay={-1.6} />
              <Kite x={958} y={326} color="#86d957" s={0.6} delay={-0.4} />
            </motion.g>

            <g transform="translate(915 508)">
              <motion.ellipse rx={40} ry={13.6} className="tl-muggu" style={{ pathLength: muggu, opacity: muggu }} />
              <motion.path d={MUGGU} className="tl-muggu" style={{ pathLength: muggu, opacity: muggu }} />
              <motion.g style={{ opacity: dots }} fill="#fff7f0">{MUGGU_DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} />)}</motion.g>
            </g>
            <motion.g style={{ opacity: arrive }}><PongalPot x={976} boil={boil} boilOn={boilOn} /></motion.g>
          </svg>

          <motion.div className="st-o st-note" style={{ ...at(36, 64, 31), opacity: note }}>
            <span className="st-note-icon"><CalendarDays size={14} /></span>
            <div><strong>{c.note}</strong><small>{c.noteWhen}</small></div>
          </motion.div>
          <motion.div className="st-o st-worry" style={{ ...at(64, 300), opacity: dream }}>{c.dream}</motion.div>
          <motion.div className="st-o st-worry" style={{ ...at(64, 300), opacity: worry }}>{c.worry}</motion.div>
          <motion.div className="st-o st-tags" style={{ ...at(600, 120), opacity: lodges }}>
            {c.lodges.map((l, i) => <span key={l} className={i === c.lodges.length - 1 ? 'is-out' : undefined}>{l}</span>)}
          </motion.div>

          <motion.div className="st-o st-trip" style={{ ...at(36, 60, 40), opacity: card, scale: cardScale }}>
            <div className="st-trip-head">
              <span className="st-av st-av--guest">{c.guest[0]}</span>
              <div><strong>{c.guest}</strong><small>{c.guestFrom}</small></div>
              <span className="st-chip-tag">{c.tag}</span>
            </div>
            <motion.p style={{ opacity: rows[0] }}><MapPin size={14} /> {c.rows[0]}</motion.p>
            <motion.p style={{ opacity: rows[1] }}><CalendarDays size={14} /> {c.rows[1]}</motion.p>
            <motion.p style={{ opacity: rows[2] }}><Users size={14} /> {c.rows[2]}</motion.p>
            <motion.span className="st-post" style={{ opacity: rows[3], scale: press, '--glow': glow }}>{c.post}</motion.span>
          </motion.div>

          <motion.div className="st-o st-reply" style={{ ...at(520, 70, 44), opacity: reply }}>
            <div className="st-trip-head">
              <span className="st-av st-av--host">{c.host[0]}</span>
              <div><strong>{c.host} <BadgeCheck size={14} className="st-ok" /></strong><small>{c.hostFrom}</small></div>
            </div>
            <p className="st-bubble">{c.reply}</p>
          </motion.div>
        </motion.div>

        <motion.div className="fs-layer fs-veil" style={{ opacity: veil }}><Emblem k={k} gold warm={warm} burst={burst} muggu /></motion.div>
        <span className="fs-title" aria-hidden="true">{c.title}</span>
      </div>

      <div className="fs-bar">
        <div className="fs-caption" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.span key={scene} className="fs-caption-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: EASE }}>
              <span className="fs-index">{pad(scene + 1)}<small> / {pad(CUES.length)}</small></span>
              {c.captions[scene]}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="fs-controls">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? c.pause : c.play} title={playing ? c.pause : c.play}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>
          <button type="button" onClick={replay} aria-label={c.replay} title={c.replay}><RotateCcw size={14} /></button>
        </div>
      </div>
    </div>
  );
}

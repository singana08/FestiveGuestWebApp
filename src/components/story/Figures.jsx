import './Figures.css';
import { motion, useMotionValue, useTransform } from 'framer-motion';

/*
 * The brand's two people (orange guest, green host) and the handshake emblem they become, shared by the
 * scroll story (/story) and the Sankranti film (/sankranti). Everything is plain SVG moved by motion values,
 * so whatever drives them (scroll or a clock) decides the pace.
 */

/** A person with their feet at (0, 0). arm: 'down' | 'wave' | 'reach' (holding something up, e.g. a kite string). */
export const Person = ({ color, bag, phone, arm = 'down' }) => (
  <g>
    {bag && <rect x={-21} y={-50} width={13} height={24} rx={4} fill="#ffc163" />}
    <path d="M-6 -14 L-9 0 M6 -14 L9 0" stroke={color} strokeWidth={7} strokeLinecap="round" />
    <path d="M0 -50 V-16" stroke={color} strokeWidth={15} strokeLinecap="round" />
    <path d={{ wave: 'M7 -44 L18 -62', reach: 'M7 -44 L22 -56' }[arm] || 'M7 -44 L13 -28'} stroke={color} strokeWidth={6} strokeLinecap="round" />
    <circle cy={-66} r={10.5} fill={color} />
    {phone && <rect x={9} y={-40} width={9} height={15} rx={2.5} fill="#fff7f0" />}
  </g>
);

/** A city tower block with lit windows, standing on y = base. */
export const Tower = ({ x, w, h, base = 455 }) => {
  const windows = [];
  for (let r = 0; r < Math.floor((h - 18) / 16); r += 1) {
    for (let c = 0; c < Math.floor((w - 10) / 12); c += 1) {
      if ((r * 7 + c * 3 + x) % 4 !== 0) windows.push(<rect key={`${r}-${c}`} x={x + 7 + c * 12} y={base - h + 12 + r * 16} width={6} height={8} rx={1} />);
    }
  }
  return (
    <g>
      <rect x={x} y={base - h} width={w} height={h} rx={3} fill="#231438" stroke="rgba(255,255,255,0.14)" />
      <g fill="rgba(255, 193, 99, 0.55)">{windows}</g>
    </g>
  );
};

/** Lights that burst out around the emblem (burst: 0 → 1). Sizes in cqw, so the parent must be a size container. */
function Light({ burst, angle, color }) {
  const x = useTransform(burst, (v) => `${Math.cos(angle) * v * 36}cqw`);
  const y = useTransform(burst, (v) => `${Math.sin(angle) * v * 25}cqw`);
  const opacity = useTransform(burst, [0, 0.2, 1], [0, 1, 0.7]);
  return <motion.span className="fg-light" style={{ x, y, opacity, background: color }} />;
}
const LIGHTS = Array.from({ length: 14 }, (_, i) => ({ angle: (i / 14) * Math.PI * 2 + 0.2, color: ['#ffc163', '#ff7a1a', '#ff4f8b', '#86d957', '#8b6cff'][i % 5] }));
const GOLD = '#e7c07a';
const GOLD_LIGHTS = LIGHTS.map((l, i) => ({ ...l, color: ['#f3d48e', GOLD, '#fff1c9'][i % 3] }));

/** One dot of the muggu (rangoli) ring, popping in as `reveal` passes its turn. */
function MugguDot({ reveal, i, n }) {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  const at = i / n;
  const scale = useTransform(reveal, [at * 0.9, at * 0.9 + 0.1], [0, 1]);
  const opacity = useTransform(reveal, [at * 0.9, at * 0.9 + 0.02], [0, 1]);
  return (
    <g transform={`translate(${60 + Math.cos(a) * 59} ${60 + Math.sin(a) * 59})`}>
      <motion.circle r={1.6} fill="#fff7f0" style={{ scale, opacity }} />
    </g>
  );
}

/**
 * The handshake that becomes the logo, the loader's figures drawn by a motion value instead of a timer.
 * k 0 → 1 plays it: they walk in, arms meet, a shake, their bodies curl into "f" and "g", the ring closes, the pin pops.
 * burst 0 → 1 throws festival lights; settle 0 → 1 shrinks and lifts it a little; muggu adds a ring of rangoli dots.
 * gold draws it all in gold first; warm 0 → 1 then turns it into the brand's orange and green.
 */
export function Emblem({ k, burst, settle, muggu = false, gold = false, warm }) {
  const none = useMotionValue(0);
  const full = useMotionValue(1);
  const w = warm || (gold ? none : full);
  const orange = useTransform(w, [0, 1], [GOLD, '#ff7a1a']);
  const green = useTransform(w, [0, 1], [GOLD, '#3fae2a']);
  const pinFill = useTransform(w, [0, 1], [GOLD, '#ff6b35']);
  const s = settle || none;
  const b = burst || none;
  const show = useTransform(k, [0, 0.12], [0, 1]);
  const grow = useTransform(k, [0, 0.12], [0.85, 1]);
  const shrink = useTransform(s, [0, 1], [1, 0.74]);
  const scale = useTransform([grow, shrink], ([g, sh]) => g * sh);
  const y = useTransform(s, (v) => `${v * -7}cqw`);
  const left = useTransform(k, [0, 0.12], [-9, 0]);
  const right = useTransform(k, [0, 0.12], [9, 0]);
  const arms = useTransform(k, [0.12, 0.27], [0, 1]);
  // a round-capped line shows a dot before it has drawn anything: keep each hidden until its turn
  const armsOn = useTransform(k, [0.119, 0.12], [0, 1]);
  const lettersOn = useTransform(k, [0.339, 0.34], [0, 1]);
  const shake = useTransform(k, [0.27, 0.3, 0.32, 0.34, 0.36], [0, -3, 2.5, -1.5, 0]);
  const letters = useTransform(k, [0.34, 0.6], [0, 1]);
  const sticks = useTransform(k, [0.34, 0.6], [1, 0]);
  const ring = useTransform(k, [0, 0.95], [0, 1]);
  const pin = useTransform(k, [0.86, 0.95, 1], [0, 1.15, 1]);
  const dots = useTransform(k, [0.6, 0.98], [0, 1]);

  return (
    <motion.div className="fg-emblem" style={{ opacity: show }} aria-hidden="true">
      <div className="fg-lights">{(gold ? GOLD_LIGHTS : LIGHTS).map((l, i) => <Light key={i} burst={b} angle={l.angle} color={l.color} />)}</div>
      <motion.svg viewBox="0 0 120 120" style={{ scale, y }}>
        <defs>
          <linearGradient id="fg-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb347" /><stop offset="0.5" stopColor="#ff6b35" /><stop offset="1" stopColor="#5cb83a" />
          </linearGradient>
          <linearGradient id="fg-ring-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dfa3" /><stop offset="0.5" stopColor="#d9a54c" /><stop offset="1" stopColor="#f3d48e" />
          </linearGradient>
        </defs>
        <circle cx={60} cy={60} r={54} className="fg-track" />
        <g transform="rotate(-90 60 60)">
          {gold && <motion.circle cx={60} cy={60} r={54} className="fg-ring fg-ring--gold" style={{ pathLength: ring }} />}
          <motion.circle cx={60} cy={60} r={54} className="fg-ring" style={{ pathLength: ring, opacity: w }} />
        </g>
        {muggu && Array.from({ length: 24 }, (_, i) => <MugguDot key={i} reveal={dots} i={i} n={24} />)}
        <motion.g style={{ x: left }}>
          <motion.circle cx={40} cy={33} r={7} style={{ fill: orange }} />
          <motion.path d="M42 45 V90" className="fg-o" style={{ opacity: sticks, stroke: orange }} />
          <motion.path d="M42 92 V57 C42 45 50 41 58 45" className="fg-o" style={{ pathLength: letters, opacity: lettersOn, stroke: orange }} />
        </motion.g>
        <motion.g style={{ x: right }}>
          <motion.circle cx={80} cy={33} r={7} style={{ fill: green }} />
          <motion.path d="M80 45 V90" className="fg-g" style={{ opacity: sticks, stroke: green }} />
          <motion.path d="M88 60 A9 9 0 1 0 70 60 A9 9 0 1 0 88 60 M88 53 V84 C88 95 76 97 70 90" className="fg-g" style={{ pathLength: letters, opacity: lettersOn, stroke: green }} />
        </motion.g>
        <motion.g style={{ y: shake }}>
          <motion.path d="M32 64 C42 63 50 64 59 69" className="fg-o" style={{ pathLength: arms, opacity: armsOn, stroke: orange }} />
          <motion.path d="M72 63 C68 66 64 68 61 69" className="fg-g" style={{ pathLength: arms, opacity: armsOn, stroke: green }} />
        </motion.g>
        <g transform="translate(60 31)"><motion.g style={{ scale: pin }}>
          <motion.path d="M0 0 C-5 -6 -7 -9 -7 -12 A7 7 0 0 1 7 -12 C7 -9 5 -6 0 0 Z" style={{ fill: pinFill }} />
          <circle cx={0} cy={-12} r={2.6} fill="#fff7f0" />
        </motion.g></g>
      </motion.svg>
    </motion.div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, MotionConfig, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import {
  ArrowRight, ArrowDown, Home as HomeIcon, MapPin, CalendarDays, Briefcase, Users, Bell, Star, Smartphone, Mail, Lock,
  BadgeCheck, Handshake, Compass, CalendarCheck, IndianRupee, Luggage,
} from 'lucide-react';
import DisclaimerModal from '../components/DisclaimerModal';
import { Person, Emblem } from '../components/story/Figures';
import { useLanguage } from '../i18n/LanguageContext';
import { homeCopy } from '../i18n/homeCopy';
import useSEO from '../hooks/useSEO';
import '../styles/Home.css';
import '../styles/Story.css';

/*
 * The scrolling landing page (/story, a preview next to the current home page).
 * One example trip told as you scroll: Ravi gets an interview call in Hyderabad, worries, posts his trip, a local
 * replies, they meet, and their handshake becomes the FestiveGuest emblem (the same figures as the loader).
 * A sticky stage plays six scenes from the page's scroll; the words are real text, so they read and index normally.
 * With reduced motion the same scenes are shown one after another as still pictures.
 */

// The illustrated world, in SVG user units; overlays are placed in the same units (as percentages).
const W = 1000, H = 560;
const ROUTE = 'M200 470 C 350 540, 560 370, 785 452';
const at = (x, y, w) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, ...(w ? { width: `${w}%` } : {}) });

// Where each scene starts, as a share of the story's scroll (the last entry is the end).
const S = [0, 0.13, 0.3, 0.48, 0.66, 0.84, 1];
const sceneAt = (v) => { const i = S.findIndex((_, k) => v < S[k + 1]); return i === -1 ? S.length - 2 : i; };

const CAPTIONS = [
  null, // the opening scene has its own heading and buttons
  { kicker: 'An example trip', title: 'Monday, 10 AM: Ravi’s interview in Hyderabad.', text: 'It’s 280 km from home. Hotels near the venue cost ₹3,000 a night, and he doesn’t know anyone there.' },
  { kicker: 'Step 1', title: 'So he posts his trip.', text: 'Where, when and why. It takes a minute, and local hosts in Hyderabad hear about it straight away.' },
  { kicker: 'Step 2', title: 'A local replies.', text: 'Sunitha lives ten minutes from the venue. Before saying yes, Ravi can see what’s checked: her phone, her email, and what other guests say. They chat in the app, and numbers stay private.' },
  { kicker: 'Step 3', title: 'Two strangers. One handshake.', text: 'That’s FestiveGuest: a traveller and a local, meeting halfway. Joining is free; if a host charges, you agree the price between you.' },
  { kicker: 'Monday, 1 PM', title: '“I got the job.”', text: 'Interviews, exams, hospital visits, a new job, a festival. Whatever brings you to a new city, someone local can make it easier.' },
];

// ── scroll plumbing ──

/** 0 → 1 as the story section scrolls past its sticky stage. Read from rects, so the desktop zoom doesn't skew it. */
function useStoryProgress(sectionRef, stageRef) {
  const p = useMotionValue(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const s = sectionRef.current?.getBoundingClientRect();
      const v = stageRef.current?.getBoundingClientRect();
      if (!s || !v) return;
      const run = s.height - v.height;
      p.set(run > 0 ? Math.min(1, Math.max(0, (v.top - s.top) / run)) : 0);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame); };
  }, [p, sectionRef, stageRef]);
  return p;
}

const useSpan = (p, a, b, from = 0, to = 1) => useTransform(p, [a, b], [from, to]);
const useBlip = (p, a, b, c, d) => useTransform(p, [a, b, c, d], [0, 1, 1, 0]);

/** A point travelling along the route as `t` goes 0 → 1 (measured on a plain copy of the path). */
function useAlong(pathRef, t) {
  const x = useMotionValue(200), y = useMotionValue(470);
  useEffect(() => {
    const place = (v) => {
      const path = pathRef.current;
      if (!path) return;
      const pt = path.getPointAtLength(v * path.getTotalLength());
      x.set(pt.x); y.set(pt.y);
    };
    place(t.get());
    return t.on('change', place);
  }, [pathRef, t, x, y]);
  return { x, y };
}

// ── the picture ──

const House = ({ x, w, h, lit = true }) => (
  <g>
    <rect x={x} y={478 - h} width={w} height={h} rx={3} fill="#2a1945" stroke="rgba(255,255,255,0.16)" />
    <path d={`M${x - 7} ${478 - h} L${x + w / 2} ${478 - h - w * 0.55} L${x + w + 7} ${478 - h} Z`} fill="#3d2466" />
    <rect x={x + w / 2 - 7} y={478 - h + 12} width={14} height={12} rx={2} fill={lit ? '#ffc163' : '#4a3270'} />
  </g>
);

const TOWERS = [[712, 38, 118], [756, 46, 172], [808, 38, 138], [852, 54, 214], [912, 40, 152], [958, 34, 108]];
const Tower = ({ x, w, h }) => {
  const windows = [];
  for (let r = 0; r < Math.floor((h - 18) / 16); r += 1) {
    for (let c = 0; c < Math.floor((w - 10) / 12); c += 1) {
      if ((r * 7 + c * 3 + x) % 4 !== 0) windows.push(<rect key={`${r}-${c}`} x={x + 7 + c * 12} y={455 - h + 12 + r * 16} width={6} height={8} rx={1} />);
    }
  }
  return (
    <g>
      <rect x={x} y={455 - h} width={w} height={h} rx={3} fill="#231438" stroke="rgba(255,255,255,0.14)" />
      <g fill="rgba(255, 193, 99, 0.55)">{windows}</g>
    </g>
  );
};

const STARS = [[60, 60], [140, 120], [230, 40], [320, 95], [410, 30], [500, 80], [590, 45], [660, 120], [740, 60], [820, 30], [900, 95], [960, 50], [380, 170], [120, 220], [560, 190]];

/** The town, the road and the city, with the overlays that tell scenes 1–4. */
function World({ p }) {
  const routeRef = useRef(null);
  const draw = useSpan(p, S[1] + 0.01, S[1] + 0.08);
  const km = useBlip(p, S[1] + 0.06, S[1] + 0.09, S[2], S[2] + 0.02);
  const dotT = useSpan(p, S[2] + 0.13, S[3]);
  const dotOpacity = useBlip(p, S[2] + 0.125, S[2] + 0.135, S[3] - 0.005, S[3] + 0.008);
  const dot = useAlong(routeRef, dotT);
  const guestT = useSpan(p, S[4], S[4] + 0.06);
  const guest = useAlong(routeRef, guestT);
  const hostScale = useSpan(p, S[3], S[3] + 0.02);
  const dim = useSpan(p, S[4] + 0.06, S[4] + 0.09, 1, 0.12);

  // overlays
  const note = useSpan(p, S[1] - 0.03, S[1] + 0.02, 1, 0);
  const tags = useBlip(p, S[1] + 0.07, S[1] + 0.11, S[2], S[2] + 0.03);
  const worry = useBlip(p, S[1] + 0.09, S[1] + 0.12, S[2], S[2] + 0.02);
  const card = useBlip(p, S[2], S[2] + 0.02, S[2] + 0.125, S[2] + 0.14);
  const cardScale = useSpan(p, S[2] + 0.12, S[2] + 0.14, 1, 0.55);
  const rows = [useSpan(p, S[2] + 0.03, S[2] + 0.045), useSpan(p, S[2] + 0.05, S[2] + 0.065), useSpan(p, S[2] + 0.07, S[2] + 0.085), useSpan(p, S[2] + 0.09, S[2] + 0.1)];
  const press = useTransform(p, [S[2] + 0.105, S[2] + 0.112, S[2] + 0.12], [1, 0.9, 1]);
  const pressGlow = useSpan(p, S[2] + 0.105, S[2] + 0.115);
  const reply = useBlip(p, S[3] + 0.03, S[3] + 0.05, S[4], S[4] + 0.02);
  const chips = [useSpan(p, S[3] + 0.06, S[3] + 0.075), useSpan(p, S[3] + 0.08, S[3] + 0.095), useSpan(p, S[3] + 0.1, S[3] + 0.115), useSpan(p, S[3] + 0.12, S[3] + 0.135)];
  const chipsOut = useSpan(p, S[4], S[4] + 0.02, 1, 0); // each check lands on its own; they leave together

  return (
    <motion.div className="st-world-in" style={{ opacity: dim }}>
      <svg className="st-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <linearGradient id="st-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffb347" /><stop offset="0.55" stopColor="#ff6b35" /><stop offset="1" stopColor="#5cb83a" />
          </linearGradient>
          <radialGradient id="st-ground" cx="50%" cy="0%" r="62%"><stop offset="0" stopColor="rgba(255,255,255,0.075)" /><stop offset="1" stopColor="rgba(255,255,255,0)" /></radialGradient>
          <radialGradient id="st-dot"><stop offset="0" stopColor="#fff7f0" /><stop offset="0.45" stopColor="#ffc163" /><stop offset="1" stopColor="rgba(255,193,99,0)" /></radialGradient>
        </defs>
        <g className="st-stars">{STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} style={{ animationDelay: `${(i % 5) * 0.7}s` }} />)}</g>
        <path d="M0 482 C 260 470 520 500 1000 456 L1000 560 L0 560 Z" fill="url(#st-ground)" />
        <House x={24} w={56} h={42} /><House x={94} w={44} h={34} lit={false} /><House x={262} w={52} h={38} />
        <path d="M156 478 V452" stroke="#3fae2a" strokeWidth={4} strokeLinecap="round" /><circle cx={156} cy={444} r={13} fill="#2f7d22" />
        {TOWERS.map(([x, w, h]) => <Tower key={x} x={x} w={w} h={h} />)}
        <text x={150} y={512} className="st-label">Guntur</text>
        <text x={850} y={492} className="st-label">Hyderabad</text>
        <path d={ROUTE} className="st-route-faint" />
        <motion.path d={ROUTE} className="st-route" style={{ pathLength: draw }} />
        <path ref={routeRef} d={ROUTE} fill="none" stroke="none" />
        <motion.text x={455} y={505} className="st-label st-km" style={{ opacity: km }}>280 km</motion.text>
        <motion.circle r={16} fill="url(#st-dot)" style={{ x: dot.x, y: dot.y, opacity: dotOpacity }} />
        <g transform="translate(842 455)"><motion.g style={{ scale: hostScale }}><g transform="scale(1.25)"><Person color="#3fae2a" arm="wave" /></g></motion.g></g>
        <motion.g style={{ x: guest.x, y: guest.y }}><g transform="scale(1.25)"><Person color="#ff7a1a" bag phone /></g></motion.g>
      </svg>

      <motion.div className="st-o st-note" style={{ ...at(30, 250, 36), opacity: note }}>
        <span className="st-note-icon"><Bell size={14} /></span>
        <div><strong>Interview call</strong><small>Hyderabad · Mon 7 Dec, 10 AM</small></div>
      </motion.div>

      <motion.div className="st-o st-worry" style={{ ...at(70, 318), opacity: worry }}>I don’t know anyone there…</motion.div>
      <motion.div className="st-o st-tags" style={{ ...at(650, 108), opacity: tags }}>
        <span>Hotel · ₹3,400 / night</span><span>Hotel · ₹2,900 / night</span><span className="is-out">Sold out</span>
      </motion.div>

      <motion.div className="st-o st-trip" style={{ ...at(30, 40, 44), opacity: card, scale: cardScale }}>
        <div className="st-trip-head">
          <span className="st-av st-av--guest">R</span>
          <div><strong>Ravi</strong><small>Guest · Guntur</small></div>
          <span className="st-chip-tag"><Briefcase size={12} /> Job interview</span>
        </div>
        <motion.p style={{ opacity: rows[0] }}><MapPin size={14} /> Hyderabad, near HITEC City</motion.p>
        <motion.p style={{ opacity: rows[1] }}><CalendarDays size={14} /> Sun 6 – Mon 7 Dec · 1 night</motion.p>
        <motion.p style={{ opacity: rows[2] }}><Users size={14} /> 1 person</motion.p>
        <motion.span className="st-post" style={{ opacity: rows[3], scale: press, '--glow': pressGlow }}>Post my trip</motion.span>
      </motion.div>

      <motion.div className="st-o st-reply" style={{ ...at(470, 40, 40), opacity: reply }}>
        <div className="st-trip-head">
          <span className="st-av st-av--host">S</span>
          <div><strong>Sunitha <BadgeCheck size={14} className="st-ok" /></strong><small>Host · Madhapur</small></div>
        </div>
        <p className="st-bubble">Welcome! I’m 10 minutes from HITEC City. Happy to host you 🙂</p>
      </motion.div>
      <motion.ul className="st-o st-checks" style={{ ...at(470, 232), opacity: chipsOut }}>
        <motion.li style={{ opacity: chips[0] }}><Smartphone size={13} /> Phone verified</motion.li>
        <motion.li style={{ opacity: chips[1] }}><Mail size={13} /> Email verified</motion.li>
        <motion.li style={{ opacity: chips[2] }}><Star size={13} /> 4.9 · 12 reviews</motion.li>
        <motion.li style={{ opacity: chips[3] }}><Lock size={13} /> Private chat, numbers hidden</motion.li>
      </motion.ul>
    </motion.div>
  );
}

/** The handshake emblem, played by the last two scenes' scroll. */
function StoryEmblem({ p }) {
  const k = useSpan(p, S[4] + 0.07, S[5]);
  const burst = useSpan(p, S[5] + 0.02, S[5] + 0.08);
  const settle = useSpan(p, S[5], S[5] + 0.05);
  return <Emblem k={k} burst={burst} settle={settle} />;
}

const Scene = ({ p }) => (
  <div className="st-world">
    <World p={p} />
    <StoryEmblem p={p} />
  </div>
);

// ── words ──

function Opening({ onJoin, onSkip }) {
  return (
    <>
      <span className="hm-eyebrow hm-glass st-eyebrow"><Luggage size={14} /> For life’s important trips</span>
      <h1 className="st-h1">A big day in a new city? <span className="hm-gradient-text">Stay with someone local.</span></h1>
      <p className="st-lead">FestiveGuest connects you with local hosts across India, for interviews, exams, hospital visits and new jobs. Scroll to see how one trip comes together.</p>
      <div className="hm-cta-row">
        <button type="button" className="hm-btn hm-btn-primary" onClick={() => onJoin('Guest')}>I need a place to stay <ArrowRight size={18} /></button>
        <button type="button" className="hm-btn hm-btn-glass" onClick={() => onJoin('Host')}><HomeIcon size={18} /> I can host someone</button>
      </div>
      <button type="button" className="st-skip" onClick={onSkip}>Skip the story <ArrowDown size={14} /></button>
    </>
  );
}

const Words = ({ i, onJoin, onSkip }) => (i === 0 ? <Opening onJoin={onJoin} onSkip={onSkip} /> : (
  <>
    <span className="st-kicker">{CAPTIONS[i].kicker}</span>
    <h2 className="st-h2">{CAPTIONS[i].title}</h2>
    <p className="st-lead">{CAPTIONS[i].text}</p>
  </>
));

function Caption({ p, i, active, children }) {
  const a = S[i], b = S[i + 1], e = 0.022;
  const first = i === 0, last = i === S.length - 2;
  const input = first ? [b - e, b] : last ? [a, a + e] : [a, a + e, b - e, b];
  const opacity = useTransform(p, input, first ? [1, 0] : last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, input, first ? [0, -18] : last ? [18, 0] : [18, 0, 0, -18]);
  // Hidden captions stay readable to screen readers (they are the story); only the opening's buttons need taking out of reach.
  return <motion.div className={`st-cap${active ? '' : ' is-off'}`} style={{ opacity, y }} inert={first && !active ? true : undefined}>{children}</motion.div>;
}

// ── the two ways to show it ──

function ScrollStory({ onJoin, onSkip }) {
  const sectionRef = useRef(null), stageRef = useRef(null);
  const p = useStoryProgress(sectionRef, stageRef);
  const [scene, setScene] = useState(0);
  const [pill, setPill] = useState(false);
  useMotionValueEvent(p, 'change', (v) => { setScene(sceneAt(v)); setPill(v > 0.08 && v < 0.995); });
  const hint = useSpan(p, 0, 0.025, 1, 0);

  return (
    <section ref={sectionRef} className="st-story" aria-label="How one trip comes together">
      <div ref={stageRef} className="st-stage">
        <div className="st-caps">
          {CAPTIONS.map((_, i) => <Caption key={i} p={p} i={i} active={scene === i}><Words i={i} onJoin={onJoin} onSkip={onSkip} /></Caption>)}
          <ol className="st-dots" aria-hidden="true">{CAPTIONS.map((_, i) => <li key={i} className={i === scene ? 'is-on' : i < scene ? 'is-done' : undefined} />)}</ol>
        </div>
        <div className="st-world-wrap"><Scene p={p} /></div>
        <motion.div className="st-hint" style={{ opacity: hint }} aria-hidden="true">Scroll <ArrowDown size={15} /></motion.div>
      </div>
      <motion.button type="button" className="hm-btn hm-btn-primary st-pill" onClick={() => onJoin('Guest')} tabIndex={pill ? 0 : -1}
        initial={false} animate={{ opacity: pill ? 1 : 0, y: pill ? 0 : 16, pointerEvents: pill ? 'auto' : 'none' }} transition={{ duration: 0.25 }}>
        Join free <ArrowRight size={16} />
      </motion.button>
    </section>
  );
}

/** Reduced motion: each scene as a still picture, in order. */
const STILL = [0.02, S[2] - 0.01, S[2] + 0.11, S[4] - 0.005, S[5] - 0.001, 1];
function StillScene({ i, onJoin, onSkip }) {
  const p = useMotionValue(STILL[i]);
  return (
    <div className="st-still">
      <div className="st-still-words"><Words i={i} onJoin={onJoin} onSkip={onSkip} /></div>
      <div className="st-world-wrap"><Scene p={p} /></div>
    </div>
  );
}

// ── the page ──

const WHY_ICONS = { '🤝': Handshake, '🧭': Compass, '🗓️': CalendarCheck, '₹': IndianRupee };

export default function Story({ user }) {
  useSEO({ title: 'How FestiveGuest works', description: 'One trip, start to finish: a traveller with a big day in a new city, a local who replies, and a handshake.', noindex: true });
  const { language, t } = useLanguage();
  const c = homeCopy[language] || homeCopy.en;
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const [joinAs, setJoinAs] = useState(null);
  const doorsRef = useRef(null);
  const join = (role) => (user ? navigate('/posts') : setJoinAs(role));
  const skip = () => doorsRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  return (
    <MotionConfig reducedMotion="user">
      <div className="hm st">
        <div className="hm-aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /><span className="a4" /></div>
        <div className="hm-wrap">
          {reduce
            ? <section className="st-stills" aria-label="How one trip comes together">{CAPTIONS.map((_, i) => <StillScene key={i} i={i} onJoin={join} onSkip={skip} />)}</section>
            : <ScrollStory onJoin={join} onSkip={skip} />}

          <section className="hm-section st-after" ref={doorsRef}>
            <div className="hm-container">
              <div className="hm-head">
                <h2 className="hm-h2">{c.hostWhyTitle}</h2>
                <p className="hm-lead">{c.hostWhySub}</p>
              </div>
              <div className="hm-purpose-grid hm-why-grid">
                {c.hostWhy.map((w) => {
                  const Icon = WHY_ICONS[w.icon] || Handshake;
                  return (
                    <article key={w.title} className="hm-glass hm-pc">
                      <span className="hm-icon-tile" aria-hidden="true"><Icon size={26} strokeWidth={1.75} /></span>
                      <h3>{w.title}</h3>
                      <p>{w.desc}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="hm-section">
            <div className="hm-container">
              <div className="hm-head">
                <h2 className="hm-h2">{c.finalTitle}</h2>
                {!user && <p className="hm-lead">{c.finalSub}</p>}
              </div>
              <div className="hm-final-grid">
                <button type="button" className="hm-glass hm-choice hm-choice--guest" onClick={() => join('Guest')}>
                  <span className="hm-icon-tile" aria-hidden="true"><Luggage size={26} strokeWidth={1.75} /></span>
                  <span className="hm-choice-title">{c.finalGuestTitle}</span>
                  <span className="hm-choice-desc">{c.finalGuestDesc}</span>
                  <span className="hm-choice-go">{c.ctaGuest} <ArrowRight size={17} /></span>
                </button>
                <button type="button" className="hm-glass hm-choice hm-choice--host" onClick={() => join('Host')}>
                  <span className="hm-icon-tile" aria-hidden="true"><HomeIcon size={26} strokeWidth={1.75} /></span>
                  <span className="hm-choice-title">{c.finalHostTitle}</span>
                  <span className="hm-choice-desc">{c.finalHostDesc}</span>
                  <span className="hm-choice-go">{c.ctaHost} <ArrowRight size={17} /></span>
                </button>
              </div>
              {!user && <p className="hm-login">{c.loginPrompt}<Link to="/login">{c.loginLink}</Link></p>}
            </div>
          </section>

          <footer className="hm-footer">
            <div className="hm-container">
              <div className="hm-footer-brand">🪔 FestiveGuest</div>
              <p className="hm-footer-tag">{c.footerTagline}</p>
              <nav className="hm-footer-links" aria-label="Footer">
                <Link to="/privacy-policy">{t('privacyPolicy')}</Link>
                <Link to="/terms-of-service">{t('termsOfService')}</Link>
                <Link to="/help">{t('helpSupport')}</Link>
                <Link to="/safety-guidelines">{t('safetyGuidelines')}</Link>
              </nav>
              <p className="hm-copy">{c.copyright.replace('{year}', new Date().getFullYear())}</p>
            </div>
          </footer>
        </div>
        {!user && <DisclaimerModal isOpen={!!joinAs} onClose={() => setJoinAs(null)} selectedRole={joinAs || ''} />}
      </div>
    </MotionConfig>
  );
}

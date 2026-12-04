import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight, BookOpen, CalendarCheck, Check, ChevronDown, Flame, HeartHandshake, House, IndianRupee, MessageCircle,
  ShieldCheck, Smartphone, Star, Trees,
} from 'lucide-react';
import DisclaimerModal from '../components/DisclaimerModal';
import SankrantiBackdrop from '../components/story/SankrantiBackdrop';
import SankrantiVideo from '../components/story/SankrantiVideo';
import { SANKRANTI_VIDEO } from '../components/story/sankrantiMedia';
import { LICENCE_URL, SCENES, SCENE_ORDER } from '../components/story/sankrantiScenes';
import { useLanguage } from '../i18n/LanguageContext';
import { sankrantiCopy, SANKRANTI_ENDS } from '../i18n/sankrantiCopy';
import { homeCopy } from '../i18n/homeCopy';
import useSEO from '../hooks/useSEO';
import { PAGES } from '../seo/pages';
import '../styles/Home.css';
import '../styles/Sankranti.css';

const ICONS = { fire: Flame, rules: CalendarCheck, price: IndianRupee, safe: ShieldCheck, village: Trees, home: House, phone: Smartphone, chat: MessageCircle, star: Star, guide: BookOpen };
const BENTO = [5, 4, 3, 3, 4, 5]; // column spans of the six for-hosts / for-guests cards
// The headings' serif (Telugu and Latin), only for this page; the browser fetches just the scripts it shows.
const SERIF_HREF = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Telugu:wght@500;700&display=swap';

// rise into view once (MotionConfig below turns the movement off for reduced motion)
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});

// glass cards lean towards a mouse, with a glare where it points (CSS does the drawing; touch is left alone)
const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget; const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((x - 0.5) * 7).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
  },
  onPointerLeave: (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); },
};

/** A small lotus muggu in gold line, used as an ornament. */
const MugguMark = ({ size = 48 }) => (
  <svg className="sk-muggu" viewBox="-70 -70 140 140" width={size} height={size} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => <path key={deg} d="M0 -14 C 14 -26, 14 -46, 0 -56 C -14 -46, -14 -26, 0 -14" transform={`rotate(${deg})`} />)}
    <circle r={10} /><circle r={64} className="sk-muggu-ring" />
  </svg>
);

/**
 * /sankranti: the Sankranti campaign, "ఇంకొకరికి చోటు — One more at the table", for Godavari hosts who make room for
 * one more and guests who want a home for the festival.
 * Real photographs fill the screen behind everything (SankrantiBackdrop) and stay put while the words scroll over
 * them: each section names its photo (data-scene), and the photo changes as that section reaches the middle of the
 * screen. The story walks through the festival — Bhogi, muggulu, Haridasulu, Gangireddulu, pindi vantalu, the harvest,
 * kites, Kanuma — then the page turns to joining. Desktop shows it at full size (not the site's usual 75–90%).
 */
function SankrantiPage({ user }) {
  const { language, t } = useLanguage();
  const lang = language === 'te' ? 'te' : 'en'; // the top bar's choice, like every other page
  const c = sankrantiCopy[lang];
  const home = homeCopy[lang] || homeCopy.en;
  useSEO({ title: c.seoTitle, description: c.seoDesc, image: PAGES['/sankranti'].image });

  useEffect(() => {
    if (document.getElementById('font-serif-telugu')) return;
    const link = Object.assign(document.createElement('link'), { id: 'font-serif-telugu', rel: 'stylesheet', href: SERIF_HREF });
    document.head.appendChild(link);
  }, []);

  const navigate = useNavigate();
  const [joinAs, setJoinAs] = useState(null);
  const join = (role) => (user ? navigate('/posts') : setJoinAs(role));
  const [city, setCity] = useState('hyderabad');
  const m = c.matches[city];
  const [as, setAs] = useState('guest');

  // which photo is behind: the section crossing the middle of the screen decides
  const rootRef = useRef(null);
  const [scene, setScene] = useState('godavari');
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setScene(e.target.dataset.scene); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    rootRef.current.querySelectorAll('[data-scene]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // a chapter shows only once it has a photo good enough for it (sankrantiScenes.js)
  const story = c.story.filter((ch) => SCENES[ch.key]);
  const chapter = story.findIndex((ch) => ch.key === scene);
  const goTo = (key) => document.getElementById(`sk-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="hm sk" lang={lang}>
        <SankrantiBackdrop active={scene} creditLabel={c.photo} />

        {/* where you are in the festival (desktop) */}
        <nav className={`sk-rail${chapter >= 0 ? ' is-on' : ''}`} aria-label={c.kicker}>
          {story.map((ch, i) => (
            <button key={ch.key} type="button" className={i === chapter ? 'is-on' : ''} aria-current={i === chapter ? 'step' : undefined} onClick={() => goTo(ch.key)}>
              <span>{ch.short}</span><i />
            </button>
          ))}
        </nav>

        <div className="hm-wrap">
          {/* ── hero: the theme, both ways in, and an example match ── */}
          <section className="sk-hero" data-scene="godavari">
            <div className="sk-hero-in">
              <div className="sk-hero-copy">
                <span className="sk-badge"><span className="sk-live" aria-hidden="true" />{c.kicker}</span>
                <h1 className="sk-h1">
                  <span className="sk-h1-line sk-h1-lead">{c.titleLead}</span>
                  {c.titleLines.map((l) => <span key={l} className="sk-h1-line"> {l}</span>)}
                </h1>
                <p className="sk-lead">{c.lead}</p>
                <div className="sk-ctas">
                  <button type="button" className="sk-btn sk-btn-glow" onClick={() => join('Host')}>{c.ctaHost} <ArrowRight size={17} /></button>
                  <button type="button" className="sk-btn sk-btn-glass" onClick={() => join('Guest')}>{c.ctaGuest}</button>
                </div>
                <ul className="sk-facts">{c.facts.map((f) => <li key={f}><Check size={14} aria-hidden="true" />{f}</li>)}</ul>
              </div>

              <aside className="sk-match-slot">
                <div className="sk-prism">
                  <div className="sk-match sk-tilt" {...tilt}>
                    <div className="sk-match-head">
                      <span className="sk-tag">{c.example.tag}</span>
                      <span className="sk-match-title">{c.example.title}</span>
                    </div>
                    <div className="sk-tabs" role="group" aria-label={c.example.title}>
                      {Object.keys(c.matches).map((k) => (
                        <button key={k} type="button" className={`sk-tab${k === city ? ' is-on' : ''}`} aria-pressed={k === city} onClick={() => setCity(k)}>{c.matches[k].city}</button>
                      ))}
                    </div>
                    <motion.div key={`${lang}-${city}`} className="sk-match-body" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                      <div className="sk-post">
                        <div className="sk-post-top">
                          <span className="sk-orb sk-orb-guest" aria-hidden="true">{m.guest.name[0]}</span>
                          <div><strong>{m.guest.name}</strong><small>{m.guest.from}</small></div>
                          <span className="sk-pill">{c.example.guest}</span>
                        </div>
                        <p>{m.guest.msg}</p>
                        <div className="sk-post-meta">{m.guest.meta.map((x) => <span key={x}>{x}</span>)}</div>
                      </div>
                      <div className="sk-post sk-post-host">
                        <div className="sk-post-top">
                          <span className="sk-orb sk-orb-host" aria-hidden="true">{m.host.name[0]}</span>
                          <div><strong>{m.host.name}</strong><small>{m.host.where}</small></div>
                          <span className="sk-pill sk-pill-green">{c.example.host}</span>
                        </div>
                        <p>{m.host.msg}</p>
                        <div className="sk-post-foot"><span>{m.host.price}</span><span><MessageCircle size={13} aria-hidden="true" /> {c.example.chat}</span></div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </aside>
            </div>
            <button type="button" className="sk-scroll" onClick={() => goTo(story[0].key)}>{c.scroll}<ChevronDown size={18} aria-hidden="true" /></button>
          </section>

          {/* ── the festival, chapter by chapter, over its own photograph ── */}
          {story.map((ch, i) => (
            <section key={ch.key} id={`sk-${ch.key}`} className={`sk-chapter${SCENES[ch.key].card === 'right' ? ' is-right' : ''}`} data-scene={ch.key}>
              <div className="sk-container">
                <motion.article className="sk-chapter-card sk-glass" {...rise()}>
                  <div className="sk-chapter-top">
                    <span className="sk-pill">{ch.kicker}</span>
                    <span className="sk-chapter-n" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(story.length).padStart(2, '0')}</span>
                  </div>
                  <h2 className="sk-chapter-title">{ch.title}</h2>
                  <p className="sk-chapter-text">{ch.text}</p>
                  <p className="sk-room"><HeartHandshake size={20} strokeWidth={1.6} aria-hidden="true" />{ch.room}</p>
                </motion.article>
              </div>
            </section>
          ))}

          {SANKRANTI_VIDEO.ready && (
            <section className="sk-section" data-scene="join">
              <div className="sk-container"><motion.div className="sk-film-frame sk-glass" {...rise()}><SankrantiVideo copy={c.film} video={SANKRANTI_VIDEO} /></motion.div></div>
            </section>
          )}

          {/* ── for hosts, for guests ── */}
          <section className="sk-section" data-scene="join">
            <div className="sk-container">
              <motion.header className="sk-head" {...rise()}>
                <span className="sk-kicker">{c.sidesKicker}</span>
                <h2 className="sk-h2">{c.sidesTitle}</h2>
              </motion.header>
              <div className="sk-bento">
                {c.sides.flatMap((side, s) => side.items.map((it, i) => {
                  const Icon = ICONS[it.icon];
                  return (
                    <motion.div key={`${s}-${i}`} className="sk-bento-cell" style={{ '--span': BENTO[s * 3 + i] }} {...rise(i)}>
                      <div className={`sk-card sk-glass sk-tilt${s ? ' is-guest' : ''}`} {...tilt}>
                        <div className="sk-card-top">
                          <span className="sk-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                          <span className={`sk-pill${s ? ' sk-pill-green' : ''}`}>{side.who}</span>
                        </div>
                        <div><h3>{it.title}</h3><p>{it.desc}</p></div>
                      </div>
                    </motion.div>
                  );
                }))}
              </div>
            </div>
          </section>

          {/* ── how it works, for either side ── */}
          <section className="sk-section sk-section-tight" data-scene="join">
            <div className="sk-container">
              <motion.div className="sk-how sk-glass" {...rise()}>
                <div className="sk-how-head">
                  <div>
                    <span className="sk-kicker">{c.howKicker}</span>
                    <h2 className="sk-h2">{c.howTitle}</h2>
                  </div>
                  <div className="sk-seg" role="group">
                    {['guest', 'host'].map((k) => <button key={k} type="button" className={as === k ? 'is-on' : ''} aria-pressed={as === k} onClick={() => setAs(k)}>{c.howAs[k]}</button>)}
                  </div>
                </div>
                <ol className="sk-steps">
                  {c.how[as].map((st, i) => (
                    <li key={`${as}-${lang}-${i}`} style={{ '--i': i }}>
                      <span className="sk-step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{st.title}</h3>
                      <p>{st.desc}</p>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          </section>

          {/* ── trust ── */}
          <section className="sk-section sk-section-tight" data-scene="join">
            <div className="sk-container">
              <motion.header className="sk-head" {...rise()}>
                <span className="sk-kicker sk-kicker-green">{c.trustKicker}</span>
                <h2 className="sk-h2">{c.trustTitle}</h2>
              </motion.header>
              <div className="sk-trust">
                {c.trust.map((it, i) => {
                  const Icon = ICONS[it.icon];
                  return (
                    <motion.div key={it.icon} className="sk-trust-box sk-glass" {...rise(i)}>
                      <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                      <h3>{it.title}</h3>
                      <p>{it.desc}</p>
                      {it.link && <Link to="/safety-guidelines" className="sk-more">{it.link} <ArrowRight size={14} /></Link>}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ── the call ── */}
          <section className="sk-section sk-final" data-scene="join">
            <div className="sk-container">
              <motion.div className="sk-prism sk-prism-lg" {...rise()}>
                <div className="sk-final-in">
                  <MugguMark />
                  <p className="sk-quote">{c.quote}</p>
                  <h2 className="sk-h2">{c.finalTitle}</h2>
                  <p className="sk-final-text">{c.finalText}</p>
                  <div className="sk-ctas sk-ctas-center">
                    <button type="button" className="sk-btn sk-btn-glow" onClick={() => join('Host')}>{c.ctaHost} <ArrowRight size={17} /></button>
                    <button type="button" className="sk-btn sk-btn-glass" onClick={() => join('Guest')}>{c.ctaGuest}</button>
                  </div>
                  {!user && <p className="sk-login">{c.login} <Link to="/login">{c.loginLink}</Link></p>}
                </div>
              </motion.div>
            </div>
          </section>

          <footer className="hm-footer sk-footer" data-scene="join">
            <div className="hm-container">
              <div className="hm-footer-brand">FestiveGuest</div>
              <p className="hm-footer-tag">{home.footerTagline}</p>
              <nav className="hm-footer-links" aria-label="Footer">
                <Link to="/privacy-policy">{t('privacyPolicy')}</Link>
                <Link to="/terms-of-service">{t('termsOfService')}</Link>
                <Link to="/help">{t('helpSupport')}</Link>
                <Link to="/safety-guidelines">{t('safetyGuidelines')}</Link>
              </nav>
              {/* every photo credited in full (CC BY-SA asks for: author, source, licence with its link, and any change) */}
              <p className="sk-credits">
                {c.photos}:{' '}
                {SCENE_ORDER.map((k, i) => (
                  <span key={k}>
                    {i ? ', ' : ''}
                    <a href={SCENES[k].page} target="_blank" rel="noopener noreferrer">{SCENES[k].by}</a>
                    {' ('}<a href={LICENCE_URL[SCENES[k].license]} target="_blank" rel="noopener noreferrer license">{SCENES[k].license}</a>)
                  </span>
                ))}
                {' '}· Wikimedia Commons · {c.photosChanged}
              </p>
              <p className="hm-copy">{home.copyright.replace('{year}', new Date().getFullYear())}</p>
            </div>
          </footer>
        </div>
        {!user && <DisclaimerModal isOpen={!!joinAs} onClose={() => setJoinAs(null)} selectedRole={joinAs || ''} />}
      </div>
    </MotionConfig>
  );
}

/** After Mukkanuma (SANKRANTI_ENDS) the campaign is over, and /sankranti sends visitors to the home page. */
export default function Sankranti(props) {
  return new Date() < SANKRANTI_ENDS ? <SankrantiPage {...props} /> : <Navigate to="/" replace />;
}

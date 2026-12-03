import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import {
  MapPin, ArrowRight, Home as HomeIcon, Megaphone, PartyPopper, GraduationCap, Briefcase, Stethoscope, TrainFront, Users,
  BadgeCheck, Star, MessageCircle,
} from 'lucide-react';
import api from '../utils/api';
import DisclaimerModal from '../components/DisclaimerModal';
import { LoadError } from '../components/Feedback';
import { useLanguage } from '../i18n/LanguageContext';
import { homeCopy } from '../i18n/homeCopy';
import { citiesInLocation } from '../components/posts/postUtils';
import useSEO from '../hooks/useSEO';
import { PAGES } from '../seo/pages';
import { CITIES, cityBySlug, cityIn } from '../seo/cities';
import { cityCopy } from '../i18n/cityCopy';
import { HostPreview } from './Explore';
import NotFound from './NotFound';
import '../styles/Home.css';
import '../styles/CityStay.css';

const EASE = [0.22, 1, 0.36, 1];
const KIND_ICON = { festival: PartyPopper, exam: GraduationCap, work: Briefcase, hospital: Stethoscope, travel: TrainFront, family: Users };
const SAFETY_ICONS = [BadgeCheck, Star, MessageCircle]; // in the order of cityCopy's safety points
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
const rise = (i = 0) => ({ initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 0.45, ease: EASE, delay: (i % 4) * 0.06 } });

/**
 * /stay/<city>: a temporary stay in one city, for what people search ("temporary stay in Hyderabad", "homestay
 * Rajahmundry", "stay with locals"). Each city's own reasons to come (src/seo/cities.js) and its live hosts from the
 * public preview make the pages genuinely different, not one page with the name swapped. Joining works as on Explore.
 */
export default function CityStay({ user }) {
  const { city: slug } = useParams();
  const c = cityBySlug(slug);
  const { language } = useLanguage();
  const e = (homeCopy[language] || homeCopy.en).explore;
  const t = cityCopy[language] || cityCopy.en;
  const p = c ? cityIn(c, language) : null; // the city in the reader's language
  const navigate = useNavigate();
  useSEO(!c ? { title: 'Page Not Found', noindex: true }
    : language === 'te' ? { ...PAGES[`/stay/${c.slug}`], title: t.seoTitle(p), description: t.seoDesc(p) }
      : PAGES[`/stay/${c.slug}`]);

  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [joinAs, setJoinAs] = useState(null);
  useEffect(() => {
    if (!c) return;
    api.get('public/preview').then((r) => setData(r.data)).catch(() => setFailed(true));
  }, [c, attempt]);

  if (!c) return <NotFound />;
  const here = (place) => c.match.some((m) => same(place, m));
  const hosts = (data?.hosts || [])
    .map((h) => ({ ...h, cities: citiesInLocation(h.location) }))
    .filter((h) => h.cities.some(here) || c.match.some((m) => h.location.toLowerCase().includes(m.toLowerCase())));
  if (slug !== c.slug) return <Navigate to={`/stay/${c.slug}`} replace />; // one standard address per city
  const looking = (data?.trips || []).find((t) => c.match.some((m) => same(t.city, m)))?.count || 0;
  // Members open the board on this city (a guest sees stays here, a host the guests coming here); visitors join first,
  // the same way as on Explore.
  const isHost = !!user && (user.userType || user.role) === 'Host';
  const openBoard = () => navigate(`/posts?city=${encodeURIComponent(c.name)}`);
  const join = (role) => (user ? openBoard() : setJoinAs(role));

  return (
    <MotionConfig reducedMotion="user">
      <div className="hm ex cs">
        <div className="hm-aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /><span className="a4" /></div>
        <div className="hm-wrap">
          <section className="hm-section ex-top">
            <div className="hm-container hm-head cs-hero">
              <span className="hm-eyebrow hm-glass"><MapPin size={14} aria-hidden="true" /> {p.name}, {p.state}</span>
              <h1 className="hm-h2">{t.titlePre(p)}<span className="hm-gradient-text">{t.titleAccent}</span></h1>
              <p className="hm-lead">{p.intro}</p>
              <div className="hm-cta-row">
                {isHost ? (
                  <button type="button" className="hm-btn hm-btn-primary" onClick={openBoard}>{t.seeComing(p)} <ArrowRight size={18} /></button>
                ) : (
                  <button type="button" className="hm-btn hm-btn-primary" onClick={() => join('Guest')}>{t.findStay(p)} <ArrowRight size={18} /></button>
                )}
                {!user && <button type="button" className="hm-btn hm-btn-glass" onClick={() => join('Host')}><HomeIcon size={18} /> {t.hostIn(p)}</button>}
              </div>
              <p className="cs-free">{t.free}</p>
            </div>
          </section>

          <section className="hm-section">
            <div className="hm-container">
              <div className="hm-head">
                <h2 className="hm-h2">{t.why(p)}</h2>
                <p className="hm-lead">{t.whyLead}</p>
              </div>
              <div className="hm-purpose-grid">
                {p.reasons.map((r, i) => {
                  const Icon = KIND_ICON[r.kind] || MapPin;
                  return (
                    <motion.article key={r.title} className="hm-glass hm-pc" {...rise(i)}>
                      <span className="hm-icon-tile" aria-hidden="true"><Icon size={26} strokeWidth={1.75} /></span>
                      <h3>{r.title}</h3>
                      <p>{r.text}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="hm-section" aria-labelledby="cs-hosts">
            <div className="hm-container">
              <div className="hm-head">
                <h2 className="hm-h2" id="cs-hosts">{t.hosts(p)}</h2>
                {looking > 0 && <p className="hm-lead">{t.looking(looking, p)}</p>}
              </div>
              {failed ? (
                <LoadError what={`hosts in ${c.name}`} onRetry={() => { setFailed(false); setAttempt((n) => n + 1); }} />
              ) : !data ? (
                <div className="ex-grid" aria-busy="true">{[0, 1, 2].map((i) => <div key={i} className="hm-glass ex-card ex-skel" />)}</div>
              ) : hosts.length ? (
                <div className="ex-grid">
                  {hosts.map((h, i) => <HostPreview key={h.id} h={h} e={e} i={i} onJoin={() => join('Guest')} />)}
                </div>
              ) : (
                <div className="hm-glass ex-empty">
                  <Megaphone size={22} aria-hidden="true" />
                  <div>
                    <strong>{t.emptyTitle(p)}</strong>
                    <p>{t.emptyText(p)}</p>
                  </div>
                  <button type="button" className="hm-btn hm-btn-primary" onClick={() => join('Guest')}>{isHost ? t.seeComing(p) : t.postTrip}</button>
                </div>
              )}
            </div>
          </section>

          <section className="hm-section">
            <div className="hm-container">
              <div className="hm-head"><h2 className="hm-h2">{t.howTitle}</h2></div>
              <ol className="hm-steps-grid cs-steps">
                {t.steps(p).map(([title, text], i) => (
                  <motion.li key={title} className="hm-glass hm-step" {...rise(i)}>
                    <span className="hm-step-num" aria-hidden="true">{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </section>

          <section className="hm-section">
            <div className="hm-container cs-safety">
              <div className="hm-head">
                <h2 className="hm-h2">{t.safetyTitle}</h2>
                <Link to="/safety-guidelines" className="hm-link">{t.safetyLink} <ArrowRight size={16} /></Link>
              </div>
              <ul className="hm-safety-list">
                {t.safety.map(([title, text], i) => {
                  const Icon = SAFETY_ICONS[i];
                  return (
                    <li key={title} className="hm-safety-item">
                      <span className="hm-icon-tile" aria-hidden="true"><Icon size={26} strokeWidth={1.75} /></span>
                      <div><h3>{title}</h3><p>{text}</p></div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section className="hm-section">
            <div className="hm-container hm-head">
              <h2 className="hm-h2">{t.others}</h2>
              <nav className="cs-cities" aria-label={t.othersLabel}>
                {CITIES.filter((x) => x.slug !== c.slug).map((x) => (
                  <Link key={x.slug} to={`/stay/${x.slug}`} className="hm-glass"><MapPin size={14} aria-hidden="true" /> {cityIn(x, language).name}</Link>
                ))}
              </nav>
            </div>
          </section>
        </div>
        <DisclaimerModal isOpen={!!joinAs} onClose={() => setJoinAs(null)} selectedRole={joinAs || ''} />
      </div>
    </MotionConfig>
  );
}

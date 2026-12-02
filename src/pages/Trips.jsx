import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Luggage, Users, Search, Inbox, CalendarCheck, History, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import api from '../utils/api';
import { LoadError } from '../components/Feedback';
import TripCard from '../components/TripCard';
import useSEO from '../hooks/useSEO';
import useSerifFont from '../hooks/useSerifFont';
import '../styles/Register.css';
import '../styles/PostsBoard.css';
import '../styles/Profile.css';
import '../styles/Trust.css';

const me = () => { try { return JSON.parse(localStorage.getItem('user') || '{}'); } catch { return {}; } };
const ORDER = ['requests', 'upcoming', 'past'];
const EASE = [0.2, 0.8, 0.2, 1];
// The panel comes in with a slight 3D tilt, leaning the way you moved; its cards follow one after another.
// custom = the signed sideways distance (0 for reduced motion, when only opacity changes).
const panel = {
  enter: (x) => ({ opacity: 0, x, y: x ? 12 : 0, rotateX: x ? -6 : 0, scale: x ? 0.985 : 1 }),
  center: { opacity: 1, x: 0, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.38, ease: EASE, staggerChildren: 0.07, delayChildren: 0.06 } },
  exit: (x) => ({ opacity: 0, x: -x / 2, transition: { duration: 0.15, ease: 'easeIn' } }),
};
const rise = { enter: { opacity: 0, y: 16 }, center: { opacity: 1, y: 0, transition: { duration: 0.36, ease: EASE } } };
const cityOf = (t) => (t.other.location || '').split(',')[0].trim();
const firstName = (name) => (name || '').split(' ')[0];

/**
 * "My trips" for travellers, "My guests" for hosts, as folder tabs on one glass panel: requests, coming up, done.
 * Nothing waits unseen behind a tab: each counts its stays, and the count turns amber and pulses when something there
 * needs you. It opens on that tab (else what's coming up); the tab stays in the address (?tab=past).
 * Beside it: the one thing to do now (review a stay, with quick stars that carry into the review form, or answer a
 * request), and the journey so far.
 */
export default function Trips() {
  const user = me();
  const isHost = (user.userType || user.role) === 'Host';
  useSEO({ title: isHost ? 'My guests' : 'My trips', noindex: true });
  const navigate = useNavigate();
  const [trips, setTrips] = useState(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const [params, setParams] = useSearchParams();
  const [stars, setStars] = useState(0);

  useEffect(() => {
    let live = true;
    api.get('stays/trips').then((res) => { if (live) setTrips(res.data || []); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [reload]);
  useSerifFont();

  const groups = {
    upcoming: (trips || []).filter((t) => t.stay.status === 'Confirmed' && !t.stay.ended).sort((a, b) => a.stay.startDate.localeCompare(b.stay.startDate)),
    requests: (trips || []).filter((t) => t.stay.status === 'Pending')
      .sort((a, b) => Number(b.stay.partnerId === user.userId) - Number(a.stay.partnerId === user.userId)), // waiting for me first
    past: (trips || []).filter((t) => t.stay.ended)
      .sort((a, b) => Number(a.reviewed) - Number(b.reviewed) || b.stay.startDate.localeCompare(a.stay.startDate)), // to review first
  };
  const findLink = (label) => <Link to="/posts" className="rg-btn rg-btn-ghost rg-btn-sm"><Search size={14} /> {label}</Link>;
  const tabs = [
    { key: 'requests', icon: Inbox, title: 'Requests', hint: isHost ? 'Travellers asking to stay with you' : 'Stays you’ve asked for, or hosts asking you',
      need: groups.requests.filter((t) => t.stay.partnerId === user.userId).length, needLabel: 'need you',
      empty: isHost ? 'No requests right now. Travellers looking for a stay in your areas are on Posts.' : 'No open requests. Post your trip and hosts in that city can offer you a stay.', cta: findLink(isHost ? 'See trip requests' : 'Find a host') },
    { key: 'upcoming', icon: CalendarCheck, title: 'Coming up', hint: isHost ? 'Guests you’ve confirmed' : 'Stays your host confirmed',
      empty: isHost ? 'When you confirm a request, the stay shows here.' : 'No trips coming up. Find a host and ask for a stay from your chat.', cta: !isHost && findLink('Find a host') },
    { key: 'past', icon: History, title: isHost ? 'Hosted' : 'Past stays', hint: isHost ? 'Guests who stayed with you' : 'Places you’ve stayed',
      need: groups.past.filter((t) => !t.reviewed).length, needLabel: 'to review',
      empty: isHost ? 'Guests you’ve hosted show here, with a reminder to review them.' : 'Places you’ve stayed show here, with a reminder to review your host.' },
  ];

  // the tab: the address's, else what needs you, else what's coming up, else the first with anything in it
  const asked = params.get('tab');
  const tab = ORDER.includes(asked) ? asked
    : !trips ? 'requests'
      : tabs.find((t) => t.need > 0)?.key || (groups.upcoming.length ? 'upcoming' : ORDER.find((k) => groups[k].length) || 'requests');
  const index = ORDER.indexOf(tab);
  const [shown, setShown] = useState(tab);
  const [dir, setDir] = useState(0);
  if (tab !== shown) { setDir(index > ORDER.indexOf(shown) ? 1 : -1); setShown(tab); }
  const slide = useReducedMotion() ? 0 : dir * 36;
  const go = (key) => setParams((p) => { const n = new URLSearchParams(p); n.set('tab', key); return n; }, { replace: true });
  const tabRefs = useRef({});
  const onTabKey = (e) => {
    const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: ORDER.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const key = ORDER[(to + ORDER.length) % ORDER.length];
    go(key); tabRefs.current[key]?.focus();
  };
  const active = tabs[index];
  const list = groups[tab];

  // the one thing to do now: review a stay, else answer a request
  const toReview = groups.past.filter((t) => !t.reviewed);
  const waiting = groups.requests.filter((t) => t.stay.partnerId === user.userId);
  const nextReview = toReview[0];
  const reviewTitle = nextReview && (isHost ? `How was ${firstName(nextReview.other.name)} as a guest?` : `How was ${cityOf(nextReview) || firstName(nextReview.other.name)}?`);
  const openReview = () => navigate(`/profile/${encodeURIComponent(nextReview.other.name)}?review${stars ? `=${stars}` : ''}`, { state: { from: '/trips', stayStart: nextReview.stay.startDate } });
  const journey = isHost
    ? [[groups.past.length, groups.past.length === 1 ? 'Guest hosted' : 'Guests hosted'], [groups.upcoming.length, 'Coming up'], [toReview.length, 'To review']]
    : [[groups.past.length, groups.past.length === 1 ? 'Stay done' : 'Stays done'],
      [new Set(groups.past.map(cityOf).filter(Boolean)).size, new Set(groups.past.map(cityOf).filter(Boolean)).size === 1 ? 'City visited' : 'Cities visited'],
      [toReview.length, 'To review']];

  return (
    <MotionConfig reducedMotion="user">
      <div className="pf">
        <div className="rg-aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /></div>
        <div className="pf-shell tp">
          <header className="tp-head">
            <h1>{isHost ? <Users size={26} /> : <Luggage size={26} />} {isHost ? 'My guests' : 'My trips'}</h1>
            <p>{isHost ? 'Every guest, from their request to your review.' : 'Every stay, from your request to your review.'}</p>
          </header>

          {trips === null && failed ? (
            <LoadError what={isHost ? 'your guests' : 'your trips'} onRetry={() => { setFailed(false); setReload((n) => n + 1); }} />
          ) : (
            <div className="tp-layout">
              <div className="tp-main">
                {/* folder tabs, on the glass panel they open */}
                <div className="tp-ftabs" role="tablist" aria-label={isHost ? 'My guests' : 'My trips'}>
                  {tabs.map(({ key, icon, title, need, needLabel }) => {
                    const on = key === tab;
                    const Icon = icon;
                    return (
                      <button key={key} ref={(el) => { tabRefs.current[key] = el; }} type="button" role="tab" id={`tp-tab-${key}`} aria-selected={on} aria-controls="tp-panel"
                        tabIndex={on ? 0 : -1} className={`tp-ftab${on ? ' is-on' : ''}`} onClick={() => go(key)} onKeyDown={onTabKey}>
                        {on && <motion.span layoutId="tp-ftab-bg" className="tp-ftab-bg" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                        <Icon size={16} aria-hidden="true" /><span className="tp-tab-label">{title}</span>
                        {trips && (
                          <span className={`tp-tab-n${need > 0 ? ' is-need' : ''}`} title={need > 0 ? `${need} ${needLabel}` : undefined}>
                            {groups[key].length}{need > 0 && <span className="tp-sr"> ({need} {needLabel})</span>}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="tp-stage">
                  <AnimatePresence mode="wait" custom={slide} initial={false}>
                    <motion.section key={tab} id="tp-panel" role="tabpanel" aria-labelledby={`tp-tab-${tab}`} className="tp-panel"
                      custom={slide} variants={panel} initial="enter" animate="center" exit="exit">
                      <div className="tp-panel-head">
                        <h2 className="tp-hint">{active.hint}</h2>
                        {active.need > 0 && <span className="tp-col-need">{active.need} {active.needLabel}</span>}
                      </div>
                      {trips === null ? (
                        <div className="tp-list">
                          {[0, 1].map((i) => (
                            <div key={i} className="tc tc--ticket tp-sk" role="status" aria-label="Loading">
                              <span className="pb-sk tc-stub" /><span className="pb-sk tc-pic" />
                              <span className="tc-body"><span className="pb-sk pb-sk--line" /><span className="pb-sk pb-sk--line pb-sk--short" /><span className="pb-sk pb-sk--btn" /></span>
                            </div>
                          ))}
                        </div>
                      ) : list.length === 0 ? (
                        <motion.div className="tp-empty" variants={rise}>
                          <span className="tp-empty-icon" aria-hidden="true"><active.icon size={26} /></span>
                          <p>{active.empty}</p>{active.cta}
                        </motion.div>
                      ) : (
                        <div className="tp-list">
                          {list.map((t) => (
                            <motion.div key={t.stay.id} variants={rise} className="tp-item">
                              <TripCard trip={t} meId={user.userId} onChanged={() => setReload((n) => n + 1)} />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.section>
                  </AnimatePresence>
                </div>
              </div>

              <aside className="tp-side" aria-label="Your next step and your journey">
                {nextReview ? (
                  <div className="tp-prism">
                    <section className="tp-action">
                      <span className="tp-kicker">Action needed · 30 sec</span>
                      <h2>{reviewTitle}</h2>
                      <p>{isHost ? 'Honest reviews help other hosts know who they’re welcoming.' : 'Honest reviews help future guests know what to expect before they meet.'}</p>
                      <div className="tp-stars" role="radiogroup" aria-label="Your rating">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
                            className={n <= stars ? 'is-on' : undefined} onClick={() => setStars(n)}>
                            <Star size={26} aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                      <button type="button" className="rg-btn rg-btn-primary tp-action-btn" onClick={openReview}>
                        {stars ? 'Share quick review' : 'Write a review'} <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </section>
                  </div>
                ) : waiting[0] ? (
                  <div className="tp-prism">
                    <section className="tp-action">
                      <span className="tp-kicker">Action needed</span>
                      <h2>{firstName(waiting[0].other.name)} is waiting for your answer</h2>
                      <p>Confirm or decline their request{waiting.length > 1 ? `, and ${waiting.length - 1} more` : ''}.</p>
                      <button type="button" className="rg-btn rg-btn-primary tp-action-btn" onClick={() => go('requests')}>Answer now <ArrowRight size={16} aria-hidden="true" /></button>
                    </section>
                  </div>
                ) : null}

                <section className="tp-journey">
                  <div className="tp-journey-head">
                    <h2>{isHost ? 'Your hosting' : 'Your journey'}</h2>
                    {user.isVerified && <span className="tp-verified"><ShieldCheck size={14} aria-hidden="true" /> Phone verified</span>}
                  </div>
                  <div className="tp-stats">
                    {journey.map(([n, label]) => (
                      <div key={label} className="tp-stat"><strong>{trips ? n : '–'}</strong><span>{label}</span></div>
                    ))}
                  </div>
                </section>
              </aside>
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { Crown, Bell, ShieldCheck, BadgeCheck, Check, Search, MessageCircle, CalendarCheck, Star, Heart, AlertTriangle } from 'lucide-react';
import api from '../utils/api';
import useSEO from '../hooks/useSEO';
import useSerifFont from '../hooks/useSerifFont';
import '../styles/Register.css';
import '../styles/Profile.css';
import '../styles/Trust.css';
import '../styles/Premium.css';

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: EASE, delay } });
const me = () => { try { return JSON.parse(localStorage.getItem('user') || '{}'); } catch { return {}; } };

// What Premium will add. Nothing is charged yet: Terms 6.3 promise the price and refund terms first.
const PERKS = [
  { key: 'featured', icon: Crown, title: 'Featured listing', text: 'Show first in Explore and in search for the cities you host in.', who: 'For hosts' },
  { key: 'alerts', icon: Bell, title: 'City alerts', text: 'Hear the moment a host or guest posts in a city from your saved searches.', who: 'For everyone' },
  { key: 'verify', icon: ShieldCheck, title: 'Priority verification', text: 'Your FestiveGuest video verification sooner, so the Trust badge is on your profile when it matters.', who: 'For everyone' },
  { key: 'badge', icon: BadgeCheck, title: 'Premium badge', text: 'A Premium mark on your profile and posts.', who: 'For everyone' },
];
const FREE_NOW = [[Search, 'Searching and posting'], [MessageCircle, 'Chats'], [CalendarCheck, 'Stays and My trips'], [Star, 'Reviews'], [Heart, 'Saved hosts'], [ShieldCheck, 'Safety tools']];

/**
 * Premium, as a preview: what it will add, that everything is free during launch, and "Tell me when it starts".
 * Tapping the extras you'd use rides along with that request, through Help's feedback endpoint (saved, and emailed
 * to support), so the team hears what matters first. Nothing here charges or changes anyone's plan.
 */
export default function Premium() {
  useSerifFont();
  useSEO({ title: 'Premium', description: 'What FestiveGuest Premium will add. Every feature is free during our launch.' });
  const user = me();
  const isHost = (user.userType || user.role) === 'Host';
  const isPremium = user.subscriptionStatus === 'paid';
  const key = `fg-premium-asked:${user.userId}`;
  const [asked, setAsked] = useState(() => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }); // { at, picks }
  const [want, setWant] = useState(() => new Set(asked?.picks || []));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // hosts see their perk first; travellers see it last
  const perks = isHost ? PERKS : [...PERKS.slice(1), PERKS[0]];

  const toggle = (k) => setWant((w) => { const n = new Set(w); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const notify = async () => {
    const picks = perks.filter((p) => want.has(p.key));
    setBusy(true); setError('');
    try {
      await api.post('feedback', {
        name: user.name, email: user.email, userType: user.userType || user.role || 'Guest',
        message: `Premium: tell me when it starts.${picks.length ? ` I'd use: ${picks.map((p) => p.title).join(', ')}.` : ''}`,
      });
      const saved = { at: new Date().toISOString(), picks: picks.map((p) => p.key) };
      localStorage.setItem(key, JSON.stringify(saved));
      setAsked(saved);
    } catch (err) {
      setError(err.response?.data?.message || 'Couldn’t send that. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="pf">
        <div className="rg-aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /></div>
        <div className="pf-shell pr">
          <motion.header className="pr-hero" {...rise()}>
            <span className="pr-crown" aria-hidden="true"><Crown size={38} /></span>
            <span className="pr-kicker"><Crown size={14} aria-hidden="true" /> FestiveGuest Premium</span>
            <h1>A few extras, coming soon. <span className="pr-glow">Everything is free until then.</span></h1>
            <p>During our launch every feature is free for everyone: no subscription, no fees. Premium will add extras on top of what you use today.</p>
            <span className={`pr-plan${isPremium ? ' is-premium' : ''}`}>
              {isPremium ? <><Crown size={14} aria-hidden="true" /> Your plan: Premium</> : <><span className="pr-dot" aria-hidden="true" /> Your plan: Free during launch</>}
            </span>
          </motion.header>

          <div className="pr-layout">
            <motion.section className="pr-main" aria-labelledby="pr-perks-title" {...rise(0.06)}>
              <header className="pr-sec-head">
                <h2 id="pr-perks-title">What Premium will add</h2>
                <p>{asked ? 'Thanks for telling us which you’d use.' : 'Tap the ones you’d use. It helps us decide what comes first.'}</p>
              </header>
              <div className="pr-perks">
                {perks.map(({ key: k, icon, title, text, who }, i) => {
                  const Icon = icon;
                  const on = want.has(k);
                  return (
                    <motion.button key={k} type="button" className="pr-perk" aria-pressed={on} disabled={!!asked} onClick={() => toggle(k)}
                      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.12 + i * 0.06 }}>
                      <span className="pr-soon">Coming</span>
                      <span className="pr-perk-icon"><Icon size={20} aria-hidden="true" /></span>
                      <strong>{title}</strong>
                      <span className="pr-perk-text">{text}</span>
                      <span className="pr-perk-foot">
                        <span className="pr-who">{who}</span>
                        <span className="pr-use">{on ? <><Check size={13} aria-hidden="true" /> I’d use this</> : 'I’d use this'}</span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>

            <motion.aside className="pr-side" {...rise(0.12)}>
              <div className="tp-prism">
                <section className="pr-cta" aria-labelledby="pr-cta-title">
                  {asked ? (
                    <div className="pr-done" role="status">
                      <span className="pr-done-icon"><Check size={20} aria-hidden="true" /></span>
                      <div>
                        <h2 id="pr-cta-title">You’re on the list</h2>
                        <p>We’ll email {user.email || 'you'} before Premium starts, with its price and refund terms. Until then, everything stays free.</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 id="pr-cta-title">Want to know when it starts?</h2>
                      <p>We’ll email you before Premium starts, with its price and refund terms. Nothing is charged unless you choose it.</p>
                      {error && <div className="rg-alert" role="alert"><AlertTriangle size={16} /> {error}</div>}
                      <button type="button" className="rg-btn rg-btn-primary" onClick={notify} disabled={busy}>
                        <Bell size={16} aria-hidden="true" /> {busy ? 'Sending…' : 'Tell me when it starts'}
                      </button>
                      <p className="pr-picked">{want.size ? `With the ${want.size} extra${want.size > 1 ? 's' : ''} you’d use.` : 'Tap the extras you’d use, and we’ll pass those on too.'}</p>
                    </>
                  )}
                </section>
              </div>

              <section className="pf-card pr-free" aria-labelledby="pr-free-title">
                <header className="pf-card-head"><h2 id="pr-free-title">Free today, for everyone</h2></header>
                <ul>
                  {FREE_NOW.map(([icon, label]) => { const Icon = icon; return <li key={label}><Icon size={16} aria-hidden="true" /> {label} <Check size={15} className="pr-tick" aria-label="free" /></li>; })}
                </ul>
                <p className="pr-fine">Before anything costs money, its price and refund terms will be in our <Link to="/terms-of-service">Terms</Link>.</p>
              </section>
            </motion.aside>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

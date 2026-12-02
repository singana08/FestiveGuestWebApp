import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Star, AlertTriangle, Reply, Flag, Clock, Sparkles, Lock, PartyPopper } from 'lucide-react';
import api from '../utils/api';
import { ask, toast } from '../utils/feedback';
import '../styles/Trust.css';

const firstName = (name) => (name || '').split(' ')[0] || 'They';
const day = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const Stars = ({ value, size = 13 }) => (
  <span className="tr-stars" aria-label={`${value} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={size} className={i < Math.round(value) ? 'is-on' : ''} aria-hidden="true" />)}
  </span>
);

// What each rating feels like, and quick phrases that write themselves into the review: for a host, or for a guest.
const MOODS = {
  host: ['Tap a star to rate', 'Needs improvement', 'Below expectations', 'It was okay', 'Great stay!', 'Felt right at home!'],
  guest: ['Tap a star to rate', 'Needs improvement', 'Below expectations', 'It was okay', 'A great guest!', 'A wonderful guest!'],
};
const HIGHLIGHTS = {
  host: ['Warm welcome', 'Great local tips', 'Safe and calm', 'Quick replies', 'Clean and comfy'],
  guest: ['Respectful', 'Clear communication', 'On time', 'Left the place tidy', 'Easy to host'],
};
const MAX = 1000;
const hasPhrase = (text, p) => text.toLowerCase().includes(p.toLowerCase());
// adds "Warm welcome." to the review, or takes it out again
const togglePhrase = (text, p) => {
  const i = text.toLowerCase().indexOf(p.toLowerCase());
  if (i < 0) return `${text.trim()} ${p}.`.trim().slice(0, MAX);
  const end = i + p.length + (text[i + p.length] === '.' ? 1 : 0);
  return (text.slice(0, i) + text.slice(end)).replace(/\s{2,}/g, ' ').trim();
};

/**
 * Writing your review of this person, at the top of their profile: open from the start when you've a stay to review
 * (with the stars chosen on My trips, from ?review=4), a slim star row once cancelled, then "Your review", sealed
 * until they review you back or 14 days pass. The rules live in the API (ReviewService); it says who may review.
 */
export function ReviewStudio({ userId, name, meId, reviewingHost, onChanged, onMine }) {
  const isOwner = !!meId && meId === userId;
  const [status, setStatus] = useState(null);
  const [form, setForm] = useState(null); // { rating, comment } while writing
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [statusKey, setStatusKey] = useState(0); // bump to re-check after saving
  const { search } = useLocation();
  const asked = new URLSearchParams(search).has('review');
  const askedStars = Math.min(5, Math.max(0, Math.round(Number(new URLSearchParams(search).get('review')) || 0)));
  const [autoOpened, setAutoOpened] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!meId || isOwner) return undefined;
    let live = true;
    api.get(`review/status/${encodeURIComponent(userId)}`)
      .then((res) => { if (live) { setStatus(res.data); onMine?.(res.data?.mine || null); } }) // the page shows a sealed one by the rating
      .catch(() => { if (live) setStatus(null); });
    return () => { live = false; };
  }, [userId, meId, isOwner, statusKey, onMine]);

  const mine = status?.mine;
  const first = firstName(name);
  const kind = reviewingHost ? 'host' : 'guest';
  const open = (rating = mine?.rating || 0) => { setForm({ rating, comment: mine?.comment || '' }); setError(''); setNotice(''); };
  // A stay to review and nothing written yet: it opens by itself, once, with ?review=4's stars. Once written, it
  // doesn't, even with ?review still in the address (a reload after saving): "Your review" shows instead, with Edit.
  if (!autoOpened && status?.canReview && !mine && !form) {
    setAutoOpened(true);
    setForm({ rating: askedStars, comment: '' });
  }
  useEffect(() => { if (autoOpened && asked) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [autoOpened, asked]);

  const submit = async () => {
    if (!form.rating) { setError('Choose a star rating.'); return; }
    if (form.comment.trim().length < 10) { setError('Please write a few words about your experience.'); return; }
    setBusy(true); setError('');
    try {
      const res = await api.post('review', { userId, rating: form.rating, comment: form.comment.trim() });
      setForm(null);
      setNotice(res.data?.message || 'Thanks for your review!');
      setStatusKey((k) => k + 1);
      onChanged?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Couldn’t save your review. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!status) return null;

  if (form) {
    const shown = hover || form.rating;
    return (
      <div className="rv-prism" ref={ref}>
        <section className="rv-studio" aria-labelledby="rv-title">
          <header className="rv-top">
            <div>
              <h2 id="rv-title" className="rv-h">{mine ? `Edit your review for ${first}` : `Write your review for ${first}`}</h2>
              <p className="rv-sub">{reviewingHost ? `Help future travellers know what staying with ${first} is like.` : `Help other hosts know what hosting ${first} is like.`}</p>
            </div>
            <span className="rv-blind"><Lock size={13} aria-hidden="true" /> 14-day blind review</span>
          </header>
          {status.theyReviewedYou && !mine && <p className="tr-nudge"><Sparkles size={14} /> {first} has reviewed you. Write yours to see it, and both appear together.</p>}
          {error && <div className="rg-alert" role="alert"><AlertTriangle size={16} /> {error}</div>}

          <div className="rv-stage">
            <div className="rv-stars" role="radiogroup" aria-label="Rating" onPointerLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={form.rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  className={n <= shown ? 'is-on' : ''} onPointerEnter={() => setHover(n)}
                  onClick={() => { setForm((f) => ({ ...f, rating: n })); setError(''); }}>
                  <Star size={30} aria-hidden="true" />
                </button>
              ))}
            </div>
            <span className={`rv-mood${shown ? '' : ' is-empty'}`}>{MOODS[kind][shown]}</span>
          </div>

          <span className="rv-label" id="rv-highlights">What stood out? <small>(optional, adds to your review)</small></span>
          <div className="rv-chips" role="group" aria-labelledby="rv-highlights">
            {HIGHLIGHTS[kind].map((p) => {
              const on = hasPhrase(form.comment, p);
              return (
                <button key={p} type="button" aria-pressed={on} className={on ? 'is-on' : ''}
                  onClick={() => { setForm((f) => ({ ...f, comment: togglePhrase(f.comment, p) })); setError(''); }}>{p}</button>
              );
            })}
          </div>

          <div className="rv-text">
            <textarea className="rv-input" rows={4} maxLength={MAX} aria-label="Your review" aria-describedby="rv-note"
              placeholder={reviewingHost ? `How was it with ${first}? Local tips they gave, how the area felt, anything that helps other travellers.` : `How was hosting ${first}? Anything that helps other hosts.`}
              value={form.comment} onChange={(e) => { setForm((f) => ({ ...f, comment: e.target.value })); setError(''); }} />
            <span className="rv-count" aria-hidden="true">{form.comment.length} / {MAX}</span>
          </div>

          <footer className="rv-foot">
            <p id="rv-note" className="rv-sub">Stays hidden until {first} reviews you too, or for 14 days, so neither of you sees the other’s first.</p>
            <div>
              <button type="button" className="rg-btn rg-btn-ghost rv-btn" onClick={() => setForm(null)} disabled={busy}>Cancel</button>
              <button type="button" className="rg-btn rg-btn-primary rv-btn" onClick={submit} disabled={busy}>
                {busy ? 'Saving…' : mine ? 'Save changes' : <>Post review <Sparkles size={15} aria-hidden="true" /></>}
              </button>
            </div>
          </footer>
        </section>
      </div>
    );
  }

  if (notice) {
    return (
      <div className="rv-prism" ref={ref}>
        <section className="rv-studio rv-done" role="status">
          <span className="rv-done-icon"><PartyPopper size={26} aria-hidden="true" /></span>
          <h2 className="rv-h">Review saved</h2>
          <p className="rv-sub">{notice}</p>
          <span className="rv-blind"><Lock size={13} aria-hidden="true" /> Sealed until {first} reviews you, or 14 days</span>
        </section>
      </div>
    );
  }

  if (status.canReview && !mine) {
    return (
      <div className="rv-prism">
        <section className="rv-studio rv-compact">
          <div>
            <h2 className="rv-h">{reviewingHost ? `How was your stay with ${first}?` : `How was hosting ${first}?`}</h2>
            <p className="rv-sub">Tap a star to start your review.</p>
          </div>
          <div className="rv-stars" role="group" aria-label="Start your review">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => open(n)}><Star size={26} aria-hidden="true" /></button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (mine && !mine.visible) {
    return (
      <section className="rv-mine" ref={ref}>
        <div className="rv-mine-head">
          <strong>Your review of {first}</strong>
          <Stars value={mine.rating} size={14} />
          {status.canReview && <button type="button" className="rg-link-btn" onClick={() => open()}>Edit</button>}
        </div>
        {mine.comment && <p className="rv-mine-text">“{mine.comment}”</p>}
        <p className="tr-pending"><Clock size={14} /> {mine.legacy
          ? 'Your earlier review isn’t shown, because reviews now need a stay you’ve both confirmed. Confirm your stay in chat, then update it.'
          : `Sealed: it appears when ${first} reviews you too, or after 14 days. You can still edit it.`}</p>
      </section>
    );
  }

  // came here to review, but can't (yet): say why, where they expected the form
  if (asked && status.reason) return <p className="tr-pending rv-reason"><Clock size={14} /> {status.reason}</p>;
  return null;
}

/** Published reviews, and one public reply from the person reviewed. Writing your own is ReviewStudio, above. */
export default function ReviewsSection({ userId, name, reviews = [], meId, onChanged }) {
  const isOwner = !!meId && meId === userId;
  const [busy, setBusy] = useState(false);
  const [replying, setReplying] = useState(null); // { id, text }
  const [reported, setReported] = useState({});
  const first = firstName(name);

  const sendReply = async () => {
    if (!replying.text.trim()) return;
    setBusy(true);
    try {
      await api.post(`review/${encodeURIComponent(replying.id)}/reply`, { text: replying.text.trim() });
      setReplying(null);
      onChanged?.();
    } catch (err) {
      toast(err.response?.data?.message || 'Couldn’t post your reply. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const report = async (review) => {
    if (!(await ask({ title: `Report ${review.reviewerName}’s review?`, text: 'The FestiveGuest team will look at it. They won’t be told who reported it.', confirmLabel: 'Report review' }))) return;
    try {
      await api.post('safety/report', {
        reportedUserId: review.reviewerId, reason: 'inappropriate', context: 'review',
        details: `Review ${review.id} on ${name}’s profile: “${(review.comment || '').slice(0, 300)}”`,
      });
      setReported((r) => ({ ...r, [review.id]: true }));
    } catch {
      toast('Couldn’t send the report. Please try again.', 'error');
    }
  };

  return (
    <div className="tr">
      <div className="tr-head">
        <h3><Star size={16} /> Reviews <span className="tr-count">{reviews.length}</span></h3>
      </div>

      {reviews.length === 0 ? (
        <p className="tr-muted">No reviews yet. Reviews appear after members have met through FestiveGuest.</p>
      ) : (
        <ul className="tr-list">
          {reviews.map((r) => (
            <li key={r.id || r.reviewerId}>
              <div className="tr-meta">
                <strong>{r.reviewerName}</strong>
                {r.reviewerRole && <span className={`tr-role tr-role--${r.reviewerRole === 'Host' ? 'host' : 'guest'}`}>{r.reviewerRole === 'Host' ? 'Host' : 'Guest'}</span>}
                <Stars value={r.rating} />
                <small>{day(r.createdAt)}</small>
                {meId && r.id && r.reviewerId !== meId && (
                  <button type="button" className="tr-flag" onClick={() => report(r)} disabled={reported[r.id]}
                    aria-label={`Report ${r.reviewerName}’s review`} title={reported[r.id] ? 'Reported' : 'Report this review'}><Flag size={12} /></button>
                )}
              </div>
              <p>{r.comment}</p>
              {r.reply && (
                <div className="tr-reply"><strong>{isOwner ? 'Your reply' : `Reply from ${first}`}</strong><p>{r.reply}</p></div>
              )}
              {isOwner && !r.reply && r.id && (replying?.id === r.id ? (
                <div className="tr-reply-form">
                  <textarea className="rg-input rg-textarea" rows={2} maxLength={500} aria-label="Your reply" placeholder="Thank them, or add context. One reply, shown publicly."
                    value={replying.text} onChange={(e) => setReplying({ id: r.id, text: e.target.value })} />
                  <div className="tr-form-actions">
                    <button type="button" className="rg-btn rg-btn-ghost rg-btn-sm" onClick={() => setReplying(null)} disabled={busy}>Cancel</button>
                    <button type="button" className="rg-btn rg-btn-primary rg-btn-sm" onClick={sendReply} disabled={busy || !replying.text.trim()}>Post reply</button>
                  </div>
                </div>
              ) : (
                <button type="button" className="rg-link-btn tr-reply-btn" onClick={() => setReplying({ id: r.id, text: '' })}><Reply size={13} /> Reply</button>
              ))}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

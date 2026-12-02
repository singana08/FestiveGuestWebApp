import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, Star, CalendarDays, MapPin, MessageCircle, UserX, ShieldCheck, Clock, Images, CalendarCheck, FileText, PenLine, Lock } from 'lucide-react';
import api from '../utils/api';
import ImageWithSas from '../components/ImageWithSas';
import ChatWidget from '../components/ChatWidget';
import SafetyActions from '../components/SafetyActions';
import Gallery from '../components/Gallery';
import ReviewsSection, { ReviewStudio } from '../components/ReviewsSection';
import ShareStay from '../components/ShareStay';
import SaveButton from '../components/SaveButton';
import MemberPosts from '../components/MemberPosts';
import useIsBlocked from '../hooks/useIsBlocked';
import { VerifiedChip, TrustChip } from '../components/VerifiedBadge';
import useSEO from '../hooks/useSEO';
import useSerifFont from '../hooks/useSerifFont';
import { LoadError } from '../components/Feedback';
import '../styles/Register.css';
import '../styles/PostsBoard.css';
import '../styles/Profile.css';

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease: EASE, delay } });
const Stars = ({ value, size = 14 }) => (
  <span className="pb-stars" aria-label={`${value} out of 5`}>
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={size} className={i < Math.round(value) ? 'is-on' : ''} />)}
  </span>
);
const monthYear = (d) => new Date(d).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

function PublicProfile() {
  const { userName } = useParams();
  const navigate = useNavigate();
  const { search, state } = useLocation(); // state, from a trip: { from, stayStart }
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [blocked, setBlocked] = useIsBlocked(profile?.userId);
  const [myReview, setMyReview] = useState(null); // yours of them (from ReviewStudio): a sealed one is explained by the rating
  const me = (() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } })();

  useSerifFont();
  useSEO({
    title: `${userName}'s Profile`,
    description: profile?.bio || `View ${userName}'s trusted host profile on FestiveGuest, India's local hosting community.`,
  });

  useEffect(() => {
    fetchPublicProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userName]);

  const fetchPublicProfile = async () => {
    setLoading(true); setLoadFailed(false);
    try {
      // Published reviews, the gallery and the reply badge all come with the profile.
      setProfile((await api.get(`user/public-profile-by-name/${encodeURIComponent(userName)}`)).data);
    } catch (error) {
      // The backend requires auth for these endpoints, so a logged-out visitor
      // gets a 401 — send them to log in and back here afterwards.
      if (error.response?.status === 401) {
        navigate(`/login?redirect=${encodeURIComponent(`/profile/${userName}`)}`);
        return;
      }
      if (error.response?.status === 404) setProfile(null); else setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  // Opened from a shared link there's no in-app history to go back to.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/posts'));

  const shell = (children) => (
    <MotionConfig reducedMotion="user">
      <div className="pf pf--public">
        <div className="rg-aurora" aria-hidden="true"><span className="a1" /><span className="a2" /><span className="a3" /></div>
        <div className="pf-shell">{children}</div>
      </div>
    </MotionConfig>
  );

  // only the first load blanks the page: a refresh after posting a review keeps it (and the studio's "Review saved")
  if (loading && !profile) return shell(<div className="pf-state"><span className="rg-spinner pb-spinner-light" /> Loading profile…</div>);

  if (loadFailed) return shell(<LoadError what="this profile" onRetry={fetchPublicProfile} />);

  if (!profile) {
    return shell(
      <div className="pf-state pf-card">
        <span className="pf-state-icon"><UserX size={24} /></span>
        <h1>Profile not found</h1>
        <p>This member may have changed their name or left FestiveGuest.</p>
        <button type="button" className="rg-btn rg-btn-primary pf-btn" onClick={goBack}><ArrowLeft size={15} /> Go back</button>
      </div>,
    );
  }

  const isHost = profile.userType === 'Host';
  const isMe = me && (me.userId === profile.userId || me.name === profile.name);
  const reviews = profile.reviews || [];
  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const byStar = [5, 4, 3, 2, 1].map((n) => ({ n, count: reviews.filter((r) => Math.round(r.rating) === n).length }));
  const areas = (profile.hostingAreas || []).filter((a) => a.state && a.cities?.length > 0);
  const firstName = (profile.name || '').split(' ')[0];
  // sealed reviews don't count yet; yours opens when they review you, or 14 days after it was first written (edits don't reset it)
  const sealedUntil = myReview && !myReview.visible && !myReview.legacy && myReview.createdAt
    && new Date(new Date(myReview.createdAt).getTime() + 14 * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  // Here to review a stay (from My trips): say which one, beside the way back
  const stayDay = state?.stayStart && new Date(state.stayStart).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const city = (profile.location || '').split(',')[0].trim();
  const reviewing = new URLSearchParams(search).has('review') && stayDay && !isMe
    && (isHost ? `Reviewing your ${stayDay} stay${city ? ` in ${city}` : ''}` : `Reviewing ${firstName}’s ${stayDay} stay with you`);

  return shell(
    <>
      <div className="pf-top">
        <button type="button" className="pf-back" onClick={goBack}><ArrowLeft size={15} /> {state?.from === '/trips' ? 'Back to My trips' : 'Back'}</button>
        {reviewing && <span className="pf-context"><PenLine size={13} aria-hidden="true" /> {reviewing}</span>}
      </div>

      <motion.section className="pf-hero" {...rise()}>
        <div className="pf-cover" aria-hidden="true"><span className="pf-cover-lights" /></div>
        <div className="pf-hero-body">
          <div className="pf-avatar-wrap">
            {profile.profileImageUrl
              ? <ImageWithSas src={profile.profileImageUrl} alt={profile.name} className="pf-avatar" fallbackText={profile.name?.charAt(0) || 'U'} />
              : <span className={`pf-avatar pf-avatar--initial pf-avatar--${isHost ? 'host' : 'guest'}`} aria-hidden="true">{(profile.name || '?').charAt(0).toUpperCase()}</span>}
          </div>
          <div className="pf-id">
            <h1>{profile.name}</h1>
            <p className="pf-meta">
              <span className={`pf-role pf-role--${isHost ? 'host' : 'guest'}`}>{isHost ? '🏡 Local host' : '🧳 Traveller'}</span>
              {profile.location && <span><MapPin size={13} /> {profile.location}</span>}
              {profile.createdAt && <span><CalendarDays size={13} /> Joined {monthYear(profile.createdAt)}</span>}
            </p>
            <p className="pf-chips">
              {profile.adminVerified && <TrustChip how={profile.verifiedHow} since={profile.verifiedSince} />}
              {profile.isVerified && <VerifiedChip />}
              {reviews.length > 0
                ? <span className="pf-chip is-gold"><Star size={12} /> {average.toFixed(1)} · {reviews.length} review{reviews.length === 1 ? '' : 's'}</span>
                : <span className="pf-chip">No reviews yet</span>}
              {profile.confirmedStays > 0 && <span className="pf-chip"><CalendarCheck size={12} /> {profile.confirmedStays} confirmed stay{profile.confirmedStays === 1 ? '' : 's'}</span>}
              {profile.responseBadge && <span className="pf-chip"><Clock size={12} /> {profile.responseBadge}</span>}
            </p>
          </div>
          {me && !isMe && (
            <div className="pf-hero-actions">
              {!blocked && <button type="button" className="rg-btn rg-btn-primary pf-btn" onClick={() => setChatOpen(true)}><MessageCircle size={15} /> Message {firstName}</button>}
              {isHost && <SaveButton userId={profile.userId} name={profile.name} />}
              <SafetyActions userId={profile.userId} userName={profile.name} context="profile" onBlockChange={(b) => { setBlocked(b); if (b) setChatOpen(false); }} />
            </div>
          )}
        </div>
      </motion.section>

      <div className="pf-grid">
        <div className="pf-col">
          <ReviewStudio key={profile.userId} userId={profile.userId} name={profile.name} meId={me?.userId} reviewingHost={isHost} onChanged={fetchPublicProfile} onMine={setMyReview} />

          {isHost && profile.gallery?.length > 0 && (
            <motion.section className="pf-card" {...rise(0.03)}>
              <header className="pf-card-head"><h2><Images size={16} /> {isMe ? 'Your place' : `${firstName}’s place`}</h2><span className="pf-count">{profile.gallery.length} photos</span></header>
              <Gallery photos={profile.gallery} ownerId={profile.userId} ownerName={profile.name} canReport={!!me && !isMe} />
            </motion.section>
          )}

          <motion.section className="pf-card" {...rise(0.05)}>
            <header className="pf-card-head"><h2>{isHost ? 'About my hosting' : 'About me'}</h2></header>
            {profile.bio ? <p className="pf-bio">{profile.bio}</p> : <p className="pf-empty">{firstName} hasn’t written a bio yet.</p>}
          </motion.section>

          <motion.section className="pf-card" {...rise(0.08)}>
            <header className="pf-card-head"><h2><FileText size={16} /> {isMe ? 'Your posts' : isHost ? `${firstName}’s listings` : `${firstName}’s trips`}</h2><span className="pf-count">{(profile.posts || []).length}</span></header>
            <MemberPosts posts={profile.posts || []} isHost={isHost} name={profile.name} />
          </motion.section>

          {isHost && areas.length > 0 && (
            <motion.section className="pf-card" {...rise(0.1)}>
              <header className="pf-card-head"><h2>Hosts in</h2><span className="pf-count">{areas.reduce((s, a) => s + a.cities.length, 0)} cities</span></header>
              <div className="pf-areas">
                {areas.map((area) => (
                  <div key={area.state} className="pf-area"><strong>{area.state}</strong><div>{area.cities.map((city) => <span key={city} className="pb-area">{city}</span>)}</div></div>
                ))}
              </div>
            </motion.section>
          )}

          <motion.section className="pf-card" {...rise(0.15)}>
            <ReviewsSection userId={profile.userId} name={profile.name} reviews={reviews} meId={me?.userId} onChanged={fetchPublicProfile} />
          </motion.section>
        </div>

        <div className="pf-col">
          <motion.section className="pf-card pf-rating" {...rise(0.08)}>
            <header className="pf-card-head"><h2>Rating</h2></header>
            {reviews.length > 0 ? (
              <>
                <div className="pf-rating-top">
                  <strong>{average.toFixed(1)}</strong>
                  <div><Stars value={average} size={16} /><small>{reviews.length} review{reviews.length === 1 ? '' : 's'}</small></div>
                </div>
                <ul className="pf-bars">
                  {byStar.map(({ n, count }) => (
                    <li key={n}>
                      <span>{n}★</span>
                      <span className="pf-bar"><motion.span initial={{ width: 0 }} animate={{ width: `${(count / reviews.length) * 100}%` }} transition={{ duration: 0.6, ease: EASE, delay: 0.25 }} /></span>
                      <span>{count}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="pf-rating-empty">
                <span className="pf-rating-empty-icon"><Star size={20} aria-hidden="true" /></span>
                <div>
                  <strong>No ratings yet</strong>
                  <p>Ratings come only from stays both people confirmed. Each review stays hidden until both have reviewed, or 14 days pass, so neither sees the other’s first.</p>
                </div>
              </div>
            )}
            {sealedUntil && (
              <p className="pf-rating-sealed"><Lock size={14} aria-hidden="true" /><span>Your {myReview.rating}★ review is sealed. It counts here once {firstName} reviews you, or on {sealedUntil} at the latest.</span></p>
            )}
          </motion.section>

          <motion.section className="pf-card" {...rise(0.12)}>
            <header className="pf-card-head"><h2><ShieldCheck size={16} /> Before you meet</h2></header>
            <ul className="pf-tips">
              <li>Keep chatting inside FestiveGuest until you’re comfortable.</li>
              <li>Meet in a public place first and share plans with family.</li>
              <li>Never pay outside the app or share OTPs.</li>
            </ul>
            {isHost && me && !isMe && <ShareStay host={profile} />}
          </motion.section>
        </div>
      </div>

      {chatOpen && (
        <div className="pb-chat-window">
          <ChatWidget recipientId={profile.userId} recipientName={profile.name} recipientImageUrl={profile.profileImageUrl} onClose={() => setChatOpen(false)} />
        </div>
      )}
    </>,
  );
}

export default PublicProfile;

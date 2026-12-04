import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { X, ArrowRight, Home as HomeIcon, Play } from 'lucide-react';
import SankrantiTale from './SankrantiTale';
import useDialog from '../../hooks/useDialog';
import '../../styles/JoinModal.css';
import './SankrantiPopup.css';

const EASE = [0.22, 1, 0.36, 1];

export const SankrantiKite = ({ size = 20 }) => (
  <svg viewBox="0 0 24 32" width={size} height={Math.round(size * 1.35)} aria-hidden="true">
    <path d="M12 1 L22 12 L12 24 L2 12 Z M12 1 V24 M2 12 H22 M12 24 q 4 3 0 7" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

function Sheet({ tale, language, user, boardLabel, onJoin, onBoard, onClose }) {
  const ref = useRef(null);
  useDialog(ref, onClose, '.sk-grid');
  // The same shape as the join dialog: a card on desktop, a bottom sheet on phones.
  const phone = window.matchMedia('(max-width: 600px)').matches;
  const motionProps = phone
    ? { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' }, transition: { duration: 0.45, ease: EASE } }
    : { initial: { opacity: 0, y: 40, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 24, scale: 0.97 }, transition: { duration: 0.45, ease: EASE } };

  return (
    <motion.div className="jm-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div ref={ref} className="jm-sheet sk-sheet" role="dialog" aria-modal="true" aria-labelledby="sk-title" tabIndex={-1} lang={language} {...motionProps}>
        <div className="jm-glow" aria-hidden="true" />
        <div className="jm-handle" aria-hidden="true" />
        <button type="button" className="jm-close sk-close" onClick={onClose} aria-label={tale.close}><X size={20} /></button>
        {/* One grid, two arrangements (SankrantiPopup.css): stacked on phones and portrait screens; on landscape
            screens the story takes the left, as large as the height allows, with the words and buttons beside it. */}
        <div className="sk-grid">
          <header className="sk-head">
            <span className="jm-badge-icon sk-badge" aria-hidden="true"><SankrantiKite size={22} /></span>
            <p className="sk-kicker">{tale.eyebrow}</p>
            <h2 id="sk-title" className="sk-title">{tale.heading}</h2>
            <p className="sk-sub">{tale.sub}</p>
          </header>
          <div className="sk-story"><div className="hm-glass hm-tale sk-tale"><SankrantiTale copy={tale} /></div></div>
          <div className="sk-actions">
            {user ? (
              <button type="button" className="jm-btn jm-btn-primary" onClick={onBoard}>{boardLabel} <ArrowRight size={17} /></button>
            ) : (
              <>
                <button type="button" className="jm-btn jm-btn-primary" onClick={() => onJoin('Guest')}>{tale.cta} <ArrowRight size={17} /></button>
                <button type="button" className="jm-btn jm-btn-ghost" onClick={() => onJoin('Host')}><HomeIcon size={17} /> {tale.ctaHost}</button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Sankranti on the home page (until SANKRANTI_ENDS): the 30-second story in a popup, with the two ways in (find a
 * host, host a guest; members go to the board). `onExited` runs once it has fully closed: the join dialog opens
 * only then, so the two dialogs never hold the page lock at the same time.
 */
const SankrantiPopup = ({ open, onExited, ...props }) => createPortal(
  <MotionConfig reducedMotion="user">
    <AnimatePresence onExitComplete={onExited}>
      {open && <Sheet key="sankranti" {...props} />}
    </AnimatePresence>
  </MotionConfig>,
  document.body,
);

/** Phones: a small card at the bottom instead of the popup opening by itself; tapping it opens the popup. */
export const SankrantiCard = ({ show, tale, banner, language, onOpen, onDismiss }) => createPortal(
  <AnimatePresence>
    {show && (
      <motion.div className="sk-card" role="complementary" aria-label={banner} lang={language}
        initial={{ y: 140, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 140, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
        <button type="button" className="sk-card-open" onClick={onOpen}>
          <span className="sk-card-icon"><SankrantiKite size={20} /></span>
          <span className="sk-card-text"><strong>{banner}</strong><small><Play size={12} fill="currentColor" /> {tale.watch}</small></span>
        </button>
        <button type="button" className="sk-card-close" onClick={onDismiss} aria-label={tale.close}><X size={18} /></button>
      </motion.div>
    )}
  </AnimatePresence>,
  document.body,
);

export default SankrantiPopup;

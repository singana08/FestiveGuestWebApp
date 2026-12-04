import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BellRing, X } from 'lucide-react';
import { pushStatus, turnOnPush, turnOffPush } from '../utils/push';
import { toast } from '../utils/feedback';
import '../styles/PushPrompt.css';

const SNOOZE = 'pushPromptSnooze';
const DAY = 24 * 60 * 60 * 1000;
const snooze = (days) => localStorage.setItem(SNOOZE, String(Date.now() + days * DAY));

/**
 * For members, on the board and in chats: a one-tap way to get notifications on this device, asked where it makes
 * sense ("don't miss a reply") instead of the browser's cold prompt on arrival. "Not now" waits 14 days.
 */
export default function PushPrompt() {
  const { pathname } = useLocation();
  const here = pathname === '/posts' || pathname === '/chats';
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!here || Number(localStorage.getItem(SNOOZE) || 0) > Date.now()) return undefined;
    let live = true;
    const id = setTimeout(async () => {
      // Only while the browser hasn't been asked yet: never after a "Block".
      if (live && (await pushStatus()) === 'off' && Notification.permission === 'default') setShow(true);
    }, 3000);
    return () => { live = false; clearTimeout(id); };
  }, [here]);

  const later = () => { snooze(14); setShow(false); };
  const turnOn = async () => {
    setBusy(true);
    const status = await turnOnPush().catch(() => 'unavailable');
    setBusy(false);
    setShow(false);
    if (status === 'on') toast('Notifications are on for this device');
    else snooze(status === 'blocked' ? 60 : 14);
  };

  return (
    <AnimatePresence>
      {show && here && (
        <motion.aside className="pp" role="dialog" aria-labelledby="pp-title"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <span className="pp-icon" aria-hidden="true"><BellRing size={20} /></span>
          <div className="pp-text">
            <strong id="pp-title">Don’t miss a reply</strong>
            <p>Get a notification on this device when someone messages you or asks to stay, even with FestiveGuest closed.</p>
            <div className="pp-actions">
              <button type="button" className="pp-btn pp-btn-primary" onClick={turnOn} disabled={busy}>{busy ? 'Turning on…' : 'Turn on'}</button>
              <button type="button" className="pp-btn" onClick={later}>Not now</button>
            </div>
          </div>
          <button type="button" className="pp-close" onClick={later} aria-label="Not now"><X size={16} /></button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

const STATUS_TEXT = {
  on: 'On for this device',
  off: 'Off for this device',
  blocked: 'Blocked in this browser’s settings',
  ios: 'Add FestiveGuest to your Home Screen first',
};

/** Profile's row for this device's notifications, with the action right there (like the phone's "Verify"). */
export function PushDeviceRow() {
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { pushStatus().then(setStatus).catch(() => setStatus('unavailable')); }, []);
  if (!status || status === 'unavailable') return null;

  const act = async () => {
    if (status === 'ios') { toast('In Safari, tap Share, then “Add to Home Screen”. Open FestiveGuest from there and turn notifications on.'); return; }
    if (status === 'blocked') { toast('Allow notifications for this site in your browser’s site settings, then reload this page.'); return; }
    setBusy(true);
    const next = await (status === 'on' ? turnOffPush() : turnOnPush()).catch(() => status);
    setBusy(false);
    setStatus(next);
    if (next === 'on') toast('Notifications are on for this device');
  };

  return (
    <li>
      <BellRing size={15} /><span>Notifications</span>
      <strong className={status === 'on' ? 'is-on' : ''}>{STATUS_TEXT[status]}</strong>
      <button type="button" className="sa-btn pf-verify-btn" onClick={act} disabled={busy}>
        {status === 'on' ? 'Turn off' : status === 'off' ? 'Turn on' : 'How'}
      </button>
    </li>
  );
}

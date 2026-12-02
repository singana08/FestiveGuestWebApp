import { useState } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import api from '../utils/api';
import GlassDialog from './posts/GlassDialog';

const WORD = 'DELETE';

/**
 * "Delete my account" on the Profile page: a quiet link that opens a dialog saying what goes, what's called off and
 * what stays (see AccountDeletion on the server); typing DELETE confirms. Afterwards the member lands signed out on the home page.
 */
export default function DeleteAccount() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const close = () => {
    if (busy) return;
    setOpen(false); setTyped(''); setError('');
  };
  const remove = async () => {
    setBusy(true); setError('');
    try {
      await api.delete('user/account');
      // Like Log out: a clean reload at home (an in-app move loses the race with Profile's own redirect to /login).
      localStorage.clear();
      sessionStorage.setItem('fg-toast', 'Your account has been deleted.');
      window.location.replace('/');
    } catch {
      setError('We couldn’t delete your account. Please try again, or write to customer-support@festiveguest.com.');
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" className="pf-delete-link" onClick={() => setOpen(true)}><Trash2 size={14} /> Delete my account</button>
      <GlassDialog open={open} onClose={close} size="sm" icon={<Trash2 size={17} />} title="Delete your account?" subtitle="This can’t be undone."
        footer={(
          <>
            <button type="button" className="rg-btn rg-btn-ghost" onClick={close} disabled={busy}>Keep my account</button>
            <button type="button" className="rg-btn pb-btn-danger" onClick={remove} disabled={busy || typed.trim().toUpperCase() !== WORD}>
              {busy ? <><span className="rg-spinner" /> Deleting…</> : 'Delete my account'}
            </button>
          </>
        )}>
        {error && <div className="rg-alert" role="alert"><AlertTriangle size={17} /> {error}</div>}
        <ul className="pf-delete-list">
          <li><strong>Deleted now:</strong> your profile, photos, posts, saved hosts and blocks.</li>
          <li><strong>Called off:</strong> open requests and upcoming stays. The other person is told.</li>
          <li><strong>Kept:</strong> messages and reviews you wrote stay with the people you sent them to, shown as “Deleted member”. Reports stay with our safety team.</li>
        </ul>
        <p className="pb-hint">You can join again later with the same email or phone.</p>
        <div className="rg-field">
          <label className="rg-label" htmlFor="pf-delete-confirm">Type {WORD} to confirm</label>
          <input id="pf-delete-confirm" className="rg-input" value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
        </div>
      </GlassDialog>
    </>
  );
}

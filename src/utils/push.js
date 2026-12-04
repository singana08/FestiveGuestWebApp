import api from './api';

// Browser notifications for members: a new message, a stay request or its answer, and for hosts a new trip in their
// areas, even with the site closed. The API sends them (Web Push, PushService.cs); public/sw.js shows them. Each
// device is turned on separately, and follows whoever is signed in on it.

const bytes = (base64url) => {
  const s = atob(base64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (base64url.length % 4)) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
};

export const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
// iPhone and iPad allow them only for the site added to the Home Screen and opened from there.
const iosBrowser = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone;

let key; // the server's public key; null when notifications are off on this server
const serverKey = () => (key ||= api.get('push/key').then((r) => r.data.publicKey).catch(() => null));

async function subscription(create) {
  const reg = await navigator.serviceWorker.register('/sw.js');
  await navigator.serviceWorker.ready;
  const existing = await reg.pushManager.getSubscription();
  if (existing || !create) return existing;
  const publicKey = await serverKey();
  return publicKey ? reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(publicKey) }) : null;
}

/** 'on' | 'off' | 'blocked' (denied in the browser) | 'ios' (add to Home Screen first) | 'unavailable' */
export async function pushStatus() {
  if (!pushSupported()) return iosBrowser() ? 'ios' : 'unavailable';
  if (!(await serverKey())) return 'unavailable';
  if (Notification.permission === 'denied') return 'blocked';
  if (Notification.permission !== 'granted') return 'off';
  const reg = await navigator.serviceWorker.getRegistration('/');
  return (await reg?.pushManager.getSubscription()) ? 'on' : 'off';
}

/** Asks the browser (its own permission prompt), then tells the API this device wants them. */
export async function turnOnPush() {
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return permission === 'denied' ? 'blocked' : 'off';
  const sub = await subscription(true);
  if (!sub) return 'unavailable';
  await api.post('push/subscribe', sub.toJSON());
  return 'on';
}

export async function turnOffPush() {
  const sub = await (await navigator.serviceWorker.getRegistration('/'))?.pushManager.getSubscription();
  if (sub) {
    await api.post('push/unsubscribe', { endpoint: sub.endpoint }).catch(() => {});
    await sub.unsubscribe();
  }
  return 'off';
}

/** After sign-in: this device's notifications go to whoever is signed in now. Never asks for permission. */
export async function syncPush() {
  if (!pushSupported() || Notification.permission !== 'granted') return;
  try {
    const sub = await subscription(true);
    if (sub) await api.post('push/subscribe', sub.toJSON());
  } catch { /* tried again at the next sign-in */ }
}

/** Before sign-out: stop this member's notifications coming to this device (the browser keeps its permission). */
export async function forgetDevice() {
  try {
    if (!pushSupported()) return;
    const sub = await (await navigator.serviceWorker.getRegistration('/'))?.pushManager.getSubscription();
    if (sub) await api.post('push/unsubscribe', { endpoint: sub.endpoint });
  } catch { /* signing out anyway */ }
}

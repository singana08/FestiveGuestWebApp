// The app's toasts and "are you sure?" boxes. <FeedbackHost /> (mounted once in App) draws them,
// so any page or component can call these without its own toast state.
let host = null;
const early = []; // toasts sent before <FeedbackHost /> mounted (it sits after the pages), shown once it does
export const connectFeedback = (fn) => { host = fn; early.splice(0).forEach(fn); return () => { if (host === fn) host = null; }; };

/** A short note in the corner. type: 'success' | 'error'. */
export const toast = (message, type = 'success') => {
  const req = { toast: { message, type, id: Date.now() } };
  if (host) host(req); else early.push(req);
};

/**
 * A styled confirm box; resolves true when confirmed, false on Cancel / Esc / a click outside.
 * opts: { title, text?, confirmLabel?, cancelLabel?, danger? }
 */
export const ask = (opts) => new Promise((resolve) => {
  if (!host) { resolve(window.confirm(opts.title)); return; }
  host({ ask: { ...opts, id: Date.now(), resolve } });
});

// Pages that are still loading report here (App's Suspense fallback); <LoaderHost /> shows the branded loader.
let loaderHost = null;
let loading = 0;
export const connectLoader = (fn) => { loaderHost = fn; fn(loading > 0); return () => { if (loaderHost === fn) loaderHost = null; }; };
export const loadingStarted = () => { loading += 1; loaderHost?.(true); };
export const loadingDone = () => { loading = Math.max(0, loading - 1); loaderHost?.(loading > 0); };

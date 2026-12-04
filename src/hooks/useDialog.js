import { useEffect } from 'react';

/**
 * A modal dialog's housekeeping, while it is mounted: the page behind can't scroll or take focus (#root is made
 * inert), focus moves into the dialog (`ref`) and back to where it was on close, and Escape closes it. iOS ignores
 * overflow:hidden for touch scrolling, so touches only scroll inside `scrollArea` (a selector).
 */
export default function useDialog(ref, onClose, scrollArea) {
  useEffect(() => {
    const { body, documentElement: html } = document;
    const appRoot = document.getElementById('root');
    const prevFocus = document.activeElement;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight, htmlOverflow: html.style.overflow };
    const scrollbar = window.innerWidth - html.clientWidth;
    body.style.overflow = 'hidden';
    body.style.paddingRight = `${scrollbar}px`;
    html.style.overflow = 'hidden';
    appRoot?.setAttribute('inert', '');
    const blockTouch = (e) => { if (!e.target.closest(scrollArea)) e.preventDefault(); };
    document.addEventListener('touchmove', blockTouch, { passive: false });
    ref.current?.focus();
    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      html.style.overflow = prev.htmlOverflow;
      appRoot?.removeAttribute('inert');
      document.removeEventListener('touchmove', blockTouch);
      if (prevFocus instanceof HTMLElement && prevFocus.isConnected) prevFocus.focus();
    };
  }, [ref, scrollArea]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
}

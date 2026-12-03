import { useEffect } from 'react';
import { SITE_URL, DEFAULT_DESCRIPTION, DEFAULT_IMAGE, fullTitle } from '../seo/pages';

function setMetaTag(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Sets the title, description, robots, canonical and preview tags as you move around the app. A public page's own
 * HTML already carries the same (vite.config.js writes it from src/seo/pages.js, which those pages pass in here);
 * this keeps them right after in-app navigation, and covers every other page.
 *
 * ponytail: no react-helmet — a few DOM writes in a useEffect cover this app's needs.
 */
export default function useSEO({ title, description, noindex = false, image } = {}) {
  useEffect(() => {
    const full = fullTitle(title);
    const desc = description || DEFAULT_DESCRIPTION;
    const img = image || DEFAULT_IMAGE;
    // Query strings/hashes are navigation state, not a distinct resource —
    // canonical (and the og:url that should match it) point at the clean path.
    const canonicalUrl = `${SITE_URL}${window.location.pathname}`;
    document.title = (import.meta.env.VITE_ENV === 'uat' ? '[UAT] ' : '') + full;
    setMetaTag('name', 'description', desc);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('property', 'og:title', full);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', img.url);
    setMetaTag('property', 'og:image:width', String(img.width));
    setMetaTag('property', 'og:image:height', String(img.height));
    setMetaTag('property', 'og:image:alt', img.alt);
    setMetaTag('name', 'twitter:title', full);
    setMetaTag('name', 'twitter:description', desc);
    setMetaTag('name', 'twitter:image', img.url);
    setLinkTag('canonical', canonicalUrl);
  }, [title, description, noindex, image]);
}

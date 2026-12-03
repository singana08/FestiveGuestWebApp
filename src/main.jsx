import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './styles/index.css'
import App from './App.jsx'

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

// Older logins saved the member's full phone number in the browser; the API now sends it masked (98******10), so drop a full one.
try {
  const saved = JSON.parse(localStorage.getItem('user'))
  if (saved && /^\d+$/.test(saved.phone || '')) {
    delete saved.phone
    localStorage.setItem('user', JSON.stringify(saved))
  }
} catch { /* nothing saved, or unreadable */ }

// Cloudflare Web Analytics (cookie-free). Live site only, so local runs and tests aren't counted.
if (location.hostname === 'www.festiveguest.com') {
  const beacon = document.createElement('script')
  beacon.type = 'module'
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = '{"token": "770e98793c8e4ba784329514dc4e77e4"}'
  document.head.appendChild(beacon)
}

// The UAT build wears a tag on every page, so nobody mistakes it for the live site.
if (import.meta.env.VITE_ENV === 'uat') {
  const tag = document.createElement('div')
  tag.className = 'uat-tag'
  tag.textContent = 'UAT · test site'
  document.body.appendChild(tag)
}

// The start-up loader (index.html) plays at least one full round (1.8s), counted from when its image arrived;
// if the app took longer, it finishes the round in progress. Then it fades out over the app.
const boot = document.getElementById('boot')
if (boot) {
  const ROUND = 1800
  const img = boot.querySelector('img')
  const started = performance.getEntriesByName(img.src)[0]?.responseEnd ?? performance.now()
  requestAnimationFrame(() => {
    const ran = performance.now() - started
    setTimeout(() => {
      boot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: 'ease-out' }).onfinish = () => boot.remove()
    }, ran < ROUND ? ROUND - ran : ROUND - (ran % ROUND))
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={googleClientId}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>
)

import { useEffect } from 'react'
import { getCookieConsent } from '../lib/cookieConsent'

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

function loadGa(id: string) {
  if (document.getElementById('ga-script')) return

  const s = document.createElement('script')
  s.id = 'ga-script'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)

  const inline = document.createElement('script')
  inline.id = 'ga-inline'
  inline.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${id.replace(/'/g, '')}', { anonymize_ip: true });
  `
  document.head.appendChild(inline)
}

export function Analytics() {
  useEffect(() => {
    if (!GA_ID?.trim()) return

    function maybeLoad() {
      if (getCookieConsent() === 'accepted') loadGa(GA_ID!.trim())
    }

    maybeLoad()
    window.addEventListener('cookie-consent-accepted', maybeLoad)
    return () => window.removeEventListener('cookie-consent-accepted', maybeLoad)
  }, [])

  return null
}

import { useState } from 'react'
import {
  needsCookieBanner,
  setCookieConsent,
  type CookieConsentValue,
} from '../lib/cookieConsent'

export function CookieConsent() {
  const [visible, setVisible] = useState(needsCookieBanner)

  function save(value: CookieConsentValue) {
    setCookieConsent(value)
    setVisible(false)
    if (value === 'accepted') {
      window.dispatchEvent(new Event('cookie-consent-accepted'))
    }
  }

  if (!visible) return null

  const hasAnalytics = Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID)

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:p-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl text-sm text-slate-600">
          <p id="cookie-title" className="font-semibold text-slate-900">
            Cookies & mesure d’audience
          </p>
          <p className="mt-1">
            Nous utilisons des cookies strictement nécessaires au fonctionnement du site.
            {hasAnalytics
              ? ' Avec votre accord, un outil de mesure d’audience peut être activé.'
              : ' Aucune mesure d’audience tierce n’est activée sur ce site.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => save('rejected')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => save('accepted')}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  )
}

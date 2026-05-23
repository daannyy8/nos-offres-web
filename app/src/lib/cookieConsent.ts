const STORAGE_KEY = 'nosoffres-cookie-consent'

export type CookieConsentValue = 'accepted' | 'rejected'

export function getCookieConsent(): CookieConsentValue | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'accepted' || v === 'rejected') return v
  } catch {
    /* ignore */
  }
  return null
}

export function setCookieConsent(value: CookieConsentValue) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* ignore */
  }
}

export function needsCookieBanner(): boolean {
  return getCookieConsent() === null
}

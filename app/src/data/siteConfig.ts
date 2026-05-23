/** Infos site & légal — surchargeables via variables VITE_* (voir .env.example). */
export function getSiteConfig() {
  const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim()
  const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim()

  return {
    brand: (import.meta.env.VITE_SITE_BRAND as string | undefined)?.trim() || 'Nos offres web',
    tagline: 'Création de sites web & maintenance',
    contactEmail: contactEmail || '',
    siteUrl: siteUrl?.replace(/\/$/, '') || '',
    legal: {
      publisherName:
        (import.meta.env.VITE_LEGAL_NAME as string | undefined)?.trim() ||
        '[Raison sociale / nom à renseigner]',
      legalForm:
        (import.meta.env.VITE_LEGAL_FORM as string | undefined)?.trim() ||
        '[Forme juridique — ex. micro-entreprise, SASU]',
      address:
        (import.meta.env.VITE_LEGAL_ADDRESS as string | undefined)?.trim() ||
        '[Adresse postale complète]',
      siret:
        (import.meta.env.VITE_LEGAL_SIRET as string | undefined)?.trim() ||
        '[SIRET / SIREN]',
      director:
        (import.meta.env.VITE_LEGAL_DIRECTOR as string | undefined)?.trim() ||
        '[Nom du responsable de publication]',
      hostName:
        (import.meta.env.VITE_HOST_NAME as string | undefined)?.trim() ||
        '[Hébergeur — ex. Vercel Inc.]',
      hostAddress:
        (import.meta.env.VITE_HOST_ADDRESS as string | undefined)?.trim() ||
        '[Adresse de l’hébergeur]',
    },
  }
}

export const defaultMetaDescription =
  'Création de sites vitrine, e-commerce et applications sur mesure. Démonstrations interactives, abonnements maintenance et devis en ligne.'

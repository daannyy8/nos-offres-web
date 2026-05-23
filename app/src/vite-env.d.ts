/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_SITE_BRAND?: string
  readonly VITE_LEGAL_NAME?: string
  readonly VITE_LEGAL_FORM?: string
  readonly VITE_LEGAL_ADDRESS?: string
  readonly VITE_LEGAL_SIRET?: string
  readonly VITE_LEGAL_DIRECTOR?: string
  readonly VITE_HOST_NAME?: string
  readonly VITE_HOST_ADDRESS?: string
  readonly VITE_GA_MEASUREMENT_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

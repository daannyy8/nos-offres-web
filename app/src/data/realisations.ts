import { sites } from './sites'

export type Realisation = {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  demoPath: string
  offerPath: string
}

/** Galerie : démos livrées comme exemples de niveau de réalisation (remplaçables par vrais clients). */
export const realisations: Realisation[] = sites.map((site) => ({
  id: site.id,
  title: site.name,
  subtitle: site.tagline,
  description: site.description,
  tags: [site.scope, formatPriceLabel(site.priceMin, site.priceMax)],
  demoPath: `/demo/${site.id}`,
  offerPath: `/site/${site.id}`,
}))

function formatPriceLabel(min: number, max: number | null): string {
  if (max === null) return `À partir de ${min} €`
  return `${min} – ${max} €`
}

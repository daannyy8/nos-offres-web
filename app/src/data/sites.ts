export type Site = {
  id: string
  name: string
  /** Sous-titre court (périmètre) */
  tagline: string
  description: string
  /** Périmètre technique / pages */
  scope: string
  priceMin: number
  /** null = « à partir de » ou fourchette ouverte */
  priceMax: number | null
  currency: string
  /** Affiché sous le prix (ex. selon complexité) */
  priceNote?: string
  /** Inclus dans le forfait */
  features: string[]
  gradient: string
  accent: string
}

export const sites: Site[] = [
  {
    id: 'vitrine-simple',
    name: 'Vitrine simple',
    tagline: 'Présentation claire, budget maîtrisé',
    description:
      'Un site professionnel pour votre activité : structure lisible, formulaire de contact, adapté mobile et tablette.',
    scope: 'Site 3 à 5 pages pour présentation',
    priceMin: 300,
    priceMax: 500,
    currency: '€',
    features: [
      'Accueil',
      'À propos',
      'Services',
      'Contact',
      'Mise en page responsive',
      'Formulaire de contact',
    ],
    gradient: 'from-violet-600/90 via-indigo-600/75 to-slate-800/90',
    accent: 'from-violet-500 to-indigo-500',
  },
  {
    id: 'vitrine-avancee',
    name: 'Vitrine avancée',
    tagline: 'Design sur mesure, contenus riches',
    description:
      'Plus de pages, une identité visuelle poussée et des modules pour blog, médias et interactions soignées.',
    scope: 'Site 5 à 10 pages avec design personnalisé',
    priceMin: 600,
    priceMax: 1000,
    currency: '€',
    features: [
      'Blog intégré',
      'Galerie',
      'Animations',
      'Formulaire avancé',
    ],
    gradient: 'from-fuchsia-600/85 via-purple-600/80 to-violet-900/85',
    accent: 'from-fuchsia-500 to-purple-600',
  },
  {
    id: 'ecommerce-basique',
    name: 'Site e-commerce basique',
    tagline: 'Petite boutique en ligne',
    description:
      'Vendez un catalogue de produits avec paiement en ligne et un suivi simple des stocks.',
    scope: 'Petite boutique',
    priceMin: 700,
    priceMax: 1050,
    currency: '€',
    features: [
      'Catalogue produits',
      'Paiement Stripe / PayPal',
      'Gestion de stock basique',
    ],
    gradient: 'from-sky-600/90 via-cyan-600/75 to-teal-700/80',
    accent: 'from-sky-400 to-cyan-500',
  },
  {
    id: 'ecommerce-complet',
    name: 'Site e-commerce complet',
    tagline: 'Boutique avec backend dédié',
    description:
      'Parcours d’achat complet, administration des commandes et outils marketing pour faire grandir les ventes.',
    scope: 'Boutique complète avec backend',
    priceMin: 1050,
    priceMax: 2100,
    currency: '€',
    features: [
      'Gestion des commandes',
      'Comptes utilisateurs',
      'Promotions',
      'API de paiement',
      'Suivi des expéditions',
      'Analytics',
    ],
    gradient: 'from-amber-600/85 via-orange-600/80 to-rose-800/85',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'sur-mesure-saas',
    name: 'Site sur mesure / SaaS',
    tagline: 'Produit web et back-office sur mesure',
    description:
      'Application métier, espace client, intégrations et automatisation : nous cadrons le projet avec vous selon la complexité.',
    scope: 'Back-office complet',
    priceMin: 1400,
    priceMax: null,
    currency: '€',
    priceNote: 'Selon complexité (cahier des charges)',
    features: [
      'Gestion clients',
      'Tableau de bord',
      'API tierces',
      'Workflows automatisés',
    ],
    gradient: 'from-emerald-600/90 via-teal-600/80 to-slate-900/90',
    accent: 'from-emerald-400 to-teal-500',
  },
]

export function getSiteById(id: string): Site | undefined {
  return sites.find((s) => s.id === id)
}

/** Affichage lisible de la fourchette tarifaire */
export function formatPriceRange(site: Site): string {
  const sym = site.currency === '€' ? '€' : site.currency
  const nb = '\u00a0'
  if (site.priceMax === null) {
    return `À partir de ${site.priceMin}${nb}${sym}`
  }
  if (site.priceMin === site.priceMax) {
    return `${site.priceMin}${nb}${sym}`
  }
  return `${site.priceMin}${nb}${sym} – ${site.priceMax}${nb}${sym}`
}

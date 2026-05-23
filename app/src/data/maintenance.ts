export type MaintenancePlan = {
  id: string
  name: string
  priceMin: number | null
  priceMax: number | null
  currency: string
  period: string
  features: string[]
  highlighted?: boolean
  priceNote?: string
  /** Périmètre contractuel indicatif */
  scope: {
    responseTime: string
    includedTime: string
    inScope: string[]
    outOfScope: string[]
  }
}

export const maintenancePlans: MaintenancePlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    priceMin: 20,
    priceMax: 40,
    currency: '€',
    period: '/ mois',
    features: ['Hébergement', 'Mises à jour sécurité', 'Support email'],
    scope: {
      responseTime: 'Réponse sous 48 h ouvrées',
      includedTime: 'Jusqu’à 30 min / mois (correctifs mineurs)',
      inScope: [
        'Surveillance hébergement et certificat HTTPS',
        'Mises à jour CMS / dépendances de sécurité',
        'Restauration depuis sauvegarde (1 fois / trimestre)',
      ],
      outOfScope: [
        'Refonte graphique ou nouvelles pages',
        'Rédaction de contenus',
        'Dépannage lié à un tiers (hors notre hébergement)',
      ],
    },
  },
  {
    id: 'standard',
    name: 'Standard',
    priceMin: 50,
    priceMax: 80,
    currency: '€',
    period: '/ mois',
    features: [
      'Tout Basic',
      'Modifications mineures (texte, images)',
      'Optimisation SEO de base',
    ],
    highlighted: true,
    scope: {
      responseTime: 'Réponse sous 24 h ouvrées',
      includedTime: 'Jusqu’à 2 h / mois',
      inScope: [
        'Tout le palier Basic',
        'Mises à jour textes, visuels, tarifs',
        'Ajustements SEO on-page (titres, meta, maillage)',
        'Vérification formulaires et liens cassés',
      ],
      outOfScope: [
        'Nouvelles fonctionnalités (blog, boutique, API)',
        'Campagnes publicitaires (voir Premium)',
        'Intégrations non prévues au contrat initial',
      ],
    },
  },
  {
    id: 'premium',
    name: 'Premium',
    priceMin: null,
    priceMax: null,
    currency: '€',
    period: '/ mois',
    priceNote: 'Sur devis',
    features: [
      'Tout Standard',
      'Modifications avancées',
      'Création de contenus',
      'Référencement complet',
      'Gestion de campagnes publicitaires',
      'Support prioritaire',
    ],
    scope: {
      responseTime: 'Réponse sous 4 h ouvrées (astreinte possible)',
      includedTime: 'Forfait heures défini au contrat (souvent 6–12 h / mois)',
      inScope: [
        'Tout le palier Standard',
        'Évolutions UX, nouvelles sections, automatisations',
        'Production ou adaptation de contenus',
        'Suivi SEO / SEA selon objectifs convenus',
      ],
      outOfScope: [
        'Projet neuf hors site sous contrat (refonte totale = devis séparé)',
        'Budget média non inclus (facturé en sus ou par le client)',
      ],
    },
  },
]

/** Exemples internes pour cadrer le palier Premium (indicatif). */
export const premiumPricingExamples = [
  {
    label: 'Vitrine + SEO & 4 h d’évolution / mois',
    range: '120 – 180 € / mois',
  },
  {
    label: 'E-commerce + contenus + suivi Ads léger',
    range: '250 – 400 € / mois',
  },
  {
    label: 'Application métier / SaaS (volume élevé)',
    range: 'Sur devis (cahier des charges)',
  },
]

export const billingNotes = [
  'Facturation mensuelle ou annuelle (remise possible sur l’annuel).',
  'Paiement par virement ou prélèvement SEPA selon votre outil (Stripe Billing, Qonto, Pennylane, etc.).',
  'Heures hors forfait : taux horaire communiqué avant intervention.',
  'Résiliation : préavis de 30 jours sauf engagement annuel signé.',
]

export function formatMaintenancePrice(plan: MaintenancePlan): string {
  if (plan.priceNote) {
    return plan.priceNote
  }
  const sym = plan.currency === '€' ? '€' : plan.currency
  const nb = '\u00a0'
  if (plan.priceMin === null || plan.priceMax === null) {
    return plan.priceNote ?? 'Sur devis'
  }
  if (plan.priceMin === plan.priceMax) {
    return `${plan.priceMin}${nb}${sym}${plan.period}`
  }
  return `${plan.priceMin}${nb}${sym} – ${plan.priceMax}${nb}${sym}${plan.period}`
}

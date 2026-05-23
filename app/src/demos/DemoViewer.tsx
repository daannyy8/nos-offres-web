import { motion, useReducedMotion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { DemoShell } from './DemoShell'

const VALID = new Set([
  'vitrine-simple',
  'vitrine-avancee',
  'ecommerce-basique',
  'ecommerce-complet',
  'sur-mesure-saas',
])

const TITLES: Record<string, string> = {
  'vitrine-simple': 'Vitrine simple',
  'vitrine-avancee': 'Vitrine avancée',
  'ecommerce-basique': 'E-commerce basique',
  'ecommerce-complet': 'E-commerce complet',
  'sur-mesure-saas': 'Sur mesure / SaaS',
}

/** Dossier sous public/demos/ */
const DEMO_FOLDER: Record<string, string> = {
  'vitrine-simple': 'vitrine-simple',
  'vitrine-avancee': 'vitrine-avancee',
  'ecommerce-basique': 'ecommerce-basique',
  'ecommerce-complet': 'ecommerce-complet',
  'sur-mesure-saas': 'sur-mesure-saas',
}

export function DemoViewer() {
  const { offerId = '' } = useParams<{ offerId: string }>()
  const reduce = useReducedMotion()
  const title = TITLES[offerId] ?? 'Démo'

  usePageMeta({
    title: VALID.has(offerId) ? `Démo — ${title}` : 'Démo introuvable',
    description: VALID.has(offerId)
      ? `Démonstration interactive : ${title}.`
      : undefined,
    path: VALID.has(offerId) ? `/demo/${offerId}` : undefined,
  })

  if (!VALID.has(offerId)) {
    return (
      <motion.div
        className="mx-auto max-w-lg px-4 py-24 text-center"
        initial={reduce ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display text-2xl font-semibold text-slate-900">
          Démo introuvable
        </h1>
        <p className="mt-2 text-slate-600">
          Cette démonstration n’existe pas ou le lien est incorrect.
        </p>
        <motion.div
          className="mt-8"
          whileHover={reduce ? undefined : { x: -3 }}
        >
          <Link
            to="/"
            className="inline-block font-medium text-violet-600 underline-offset-4 transition hover:underline"
          >
            ← Retour à l’accueil
          </Link>
        </motion.div>
      </motion.div>
    )
  }

  const folder = DEMO_FOLDER[offerId]
  const base = import.meta.env.BASE_URL
  const embedSrc = `${base}demos/${folder}/index.html`.replace(/\/+/g, '/')

  return <DemoShell title={title} offerId={offerId} embedSrc={embedSrc} />
}

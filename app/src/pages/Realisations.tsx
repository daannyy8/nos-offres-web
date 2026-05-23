import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import { realisations } from '../data/realisations'
import { usePageMeta } from '../hooks/usePageMeta'

export function Realisations() {
  const reduce = useReducedMotion()

  usePageMeta({
    title: 'Réalisations & démos',
    description:
      'Exemples de sites vitrine, e-commerce et outils métier — démonstrations interactives navigables.',
    path: '/realisations',
  })

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <FadeIn className="mx-auto max-w-2xl text-center" y={16}>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-violet-600">
          Portfolio
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Réalisations & démos
        </h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          Chaque carte ouvre une <strong>démo interactive</strong> (mini-site réel).
          Remplacez ces exemples par vos projets clients lorsque vous les aurez.
        </p>
      </FadeIn>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {realisations.map((r, i) => (
          <motion.li
            key={r.id}
            initial={reduce ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: reduce ? 0 : i * 0.06, duration: 0.45 }}
          >
            <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-violet-200 hover:shadow-md">
              <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
                Démo {i + 1}
              </p>
              <h2 className="font-display mt-2 text-xl font-semibold text-slate-900">
                {r.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{r.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {r.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to={r.demoPath}
                  className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Voir la démo
                </Link>
                <Link
                  to={r.offerPath}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Offre
                </Link>
              </div>
            </article>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

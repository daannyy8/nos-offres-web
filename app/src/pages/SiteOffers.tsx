import { motion, useReducedMotion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import { formatPriceRange, getSiteById } from '../data/sites'
import { usePageMeta } from '../hooks/usePageMeta'

export function SiteOffers() {
  const { siteId } = useParams<{ siteId: string }>()
  const site = siteId ? getSiteById(siteId) : undefined
  const reduce = useReducedMotion()

  usePageMeta({
    title: site?.name ?? 'Offre',
    description: site?.description,
    path: site ? `/site/${site.id}` : undefined,
  })

  if (!site) {
    return (
      <motion.div
        className="mx-auto max-w-lg px-4 py-24 text-center"
        initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display text-2xl font-semibold text-slate-900">
          Offre introuvable
        </h1>
        <p className="mt-2 text-slate-600">
          Cette formule n’existe pas ou le lien est incorrect.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block font-medium text-violet-600 underline-offset-4 transition hover:underline"
        >
          ← Retour à l’accueil
        </Link>
      </motion.div>
    )
  }

  return (
    <div>
      <motion.section
        className={`relative overflow-hidden bg-gradient-to-br ${site.gradient} px-4 py-14 sm:px-6 sm:py-20`}
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.45 }}
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(255,255,255,0.35),transparent)]"
          initial={reduce ? undefined : { opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="relative mx-auto max-w-6xl">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : 0.1, duration: 0.4 }}
          >
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/95 transition hover:text-white"
            >
              <motion.span aria-hidden whileHover={{ x: -3 }}>
                ←
              </motion.span>{' '}
              Toutes les offres
            </Link>
          </motion.div>
          <motion.p
            className="text-sm font-medium text-white/90"
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : 0.12 }}
          >
            {site.scope}
          </motion.p>
          <motion.h1
            className="font-display mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : 0.18, duration: 0.45 }}
          >
            {site.name}
          </motion.h1>
          <motion.p
            className="mt-2 text-lg text-white/95 sm:text-xl"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.26 }}
          >
            {site.tagline}
          </motion.p>
          <motion.p
            className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-white/90 sm:text-base"
            initial={reduce ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : 0.32 }}
          >
            {site.description}
          </motion.p>
        </div>
      </motion.section>

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <FadeIn className="text-center">
          <h2 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl">
            Tarif indicatif
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Fourchette pour un projet type ; le devis final dépend du cahier des
            charges et des intégrations.
          </p>
        </FadeIn>

        <motion.article
          className="relative mt-10 overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-b from-violet-50/90 to-white p-8 shadow-sm sm:p-10"
          initial={reduce ? undefined : { opacity: 0, y: 28 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={
            reduce
              ? undefined
              : { boxShadow: '0 20px 50px -12px rgba(109, 40, 217, 0.2)' }
          }
        >
          <div className="text-center">
            <p className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              {formatPriceRange(site)}
            </p>
            {site.priceNote && (
              <p className="mt-2 text-sm text-slate-600">{site.priceNote}</p>
            )}
          </div>
          <h3 className="font-display mt-10 text-lg font-semibold text-slate-900">
            Inclus dans cette formule
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {site.features.map((f, i) => (
              <motion.li
                key={f}
                className="flex gap-3"
                initial={reduce ? undefined : { opacity: 0, x: -8 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: reduce ? 0 : 0.04 * i,
                  duration: 0.35,
                }}
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                  aria-hidden
                />
                <span>{f}</span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <Link
                to={`/devis?offer=${site.id}`}
                className={`block rounded-xl bg-gradient-to-r ${site.accent} px-8 py-3.5 text-center text-sm font-semibold text-white shadow-md transition hover:brightness-105`}
              >
                Demander un devis
              </Link>
            </motion.div>
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <Link
                to={`/demo/${site.id}`}
                className="block rounded-xl border border-slate-200 bg-white py-3.5 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                Voir la démo interactive
              </Link>
            </motion.div>
            <Link
              to="/"
              className="rounded-xl border border-transparent py-3.5 text-center text-sm font-semibold text-violet-700 transition hover:underline"
            >
              Autres offres
            </Link>
          </div>
        </motion.article>
      </div>
    </div>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import { formatPriceRange, sites } from '../data/sites'
import { usePageMeta } from '../hooks/usePageMeta'

export function Home() {
  const reduce = useReducedMotion()

  usePageMeta({
    title: 'Création de sites & maintenance',
    description:
      'Offres vitrine, e-commerce et sur mesure. Démos interactives et devis en ligne.',
    path: '/',
    noSuffix: false,
  })

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <FadeIn className="mx-auto max-w-2xl text-center" y={18}>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-violet-600">
          Création de sites web
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Nos offres par type de projet
        </h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          De la vitrine au e-commerce et aux applications sur mesure : parcourez
          les formules, ouvrez une démo interactive et demandez un devis quand
          vous êtes prêt.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <motion.div
            whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <Link
              to="/realisations"
              className="inline-block rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              Voir les démos
            </Link>
          </motion.div>
          <motion.div
            whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <Link
              to="/maintenance"
              className="inline-block rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              Maintenance
            </Link>
          </motion.div>
          <motion.div
            whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <Link
              to="/devis"
              className="inline-block rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-shadow duration-300 hover:bg-violet-700 hover:shadow-lg"
            >
              Demander un devis
            </Link>
          </motion.div>
        </div>
      </FadeIn>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {sites.map((site, i) => (
          <motion.li
            key={site.id}
            initial={reduce ? undefined : { opacity: 0, y: 32 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-56px 0px -10% 0px' }}
            transition={{
              duration: reduce ? 0 : 0.52,
              delay: reduce ? 0 : 0.06 + i * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -8,
                    transition: { type: 'spring', stiffness: 320, damping: 22 },
                  }
            }
          >
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm ring-1 ring-slate-100 transition-shadow duration-300 hover:border-violet-200/90 hover:shadow-xl">
              <motion.div
                className={`relative h-36 bg-gradient-to-br ${site.gradient} p-6 sm:h-40`}
                whileHover={
                  reduce
                    ? undefined
                    : { scale: 1.02 }
                }
                transition={{ duration: 0.35 }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.35),transparent_55%)]" />
                <div className="relative flex h-full flex-col justify-end">
                  <p className="text-xs font-medium uppercase tracking-wider text-white/90">
                    {formatPriceRange(site)}
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-semibold text-white drop-shadow-sm">
                    {site.name}
                  </h2>
                  <p className="mt-1 text-sm text-white/90">{site.tagline}</p>
                </div>
              </motion.div>
              <div className="flex flex-1 flex-col p-6 text-left">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {site.scope}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-slate-800">
                  {site.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <motion.span
                    className="inline-flex min-[480px]:flex-initial flex-1"
                    whileHover={reduce ? undefined : { scale: 1.03 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    <Link
                      to={`/site/${site.id}`}
                      className={`inline-flex w-full items-center justify-center gap-1 rounded-full bg-gradient-to-r ${site.accent} px-4 py-2.5 text-sm font-medium text-white shadow-md transition-shadow duration-300 hover:shadow-lg`}
                    >
                      Détail & tarif
                      <motion.span
                        aria-hidden
                        className="inline-block"
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        whileHover={{ x: 4 }}
                      >
                        →
                      </motion.span>
                    </Link>
                  </motion.span>
                  <motion.span
                    className="inline-flex min-[480px]:flex-initial flex-1"
                    whileHover={reduce ? undefined : { scale: 1.03 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    <Link
                      to={`/demo/${site.id}`}
                      className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-300 hover:border-violet-200 hover:bg-white"
                    >
                      Voir la démo
                    </Link>
                  </motion.span>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

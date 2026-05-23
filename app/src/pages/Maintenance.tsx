import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import {
  billingNotes,
  formatMaintenancePrice,
  maintenancePlans,
  premiumPricingExamples,
} from '../data/maintenance'
import { usePageMeta } from '../hooks/usePageMeta'

export function Maintenance() {
  const reduce = useReducedMotion()

  usePageMeta({
    title: 'Abonnements maintenance',
    description:
      'Hébergement, sécurité et évolutions : paliers Basic, Standard et Premium avec périmètre indicatif.',
    path: '/maintenance',
  })

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <FadeIn className="mx-auto max-w-2xl text-center" y={16}>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-violet-600">
          Après livraison
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Abonnements maintenance
        </h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          Hébergement, sécurité et évolutions : choisissez le niveau d’accompagnement
          qui correspond à votre rythme.
        </p>
      </FadeIn>

      <ul className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
        {maintenancePlans.map((plan, i) => (
          <motion.li
            key={plan.id}
            initial={reduce ? undefined : { opacity: 0, y: 36 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-48px' }}
            transition={{
              duration: 0.5,
              delay: reduce ? 0 : 0.08 * i,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -10,
                    transition: { type: 'spring', stiffness: 280, damping: 20 },
                  }
            }
          >
            <article
              className={`flex h-full flex-col rounded-2xl border p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl ${
                plan.highlighted
                  ? 'border-violet-300 bg-gradient-to-b from-violet-50 to-white ring-2 ring-violet-200/80'
                  : 'border-slate-200 bg-white'
              }`}
            >
              {plan.highlighted && (
                <span className="mb-3 inline-flex w-fit rounded-full bg-violet-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                  Le plus demandé
                </span>
              )}
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {plan.name}
              </h2>
              <p className="mt-4 font-display text-3xl font-semibold text-slate-900">
                {formatMaintenancePrice(plan)}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-700">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
                <p>
                  <strong className="text-slate-800">Délai :</strong>{' '}
                  {plan.scope.responseTime}
                </p>
                <p className="mt-1">
                  <strong className="text-slate-800">Temps inclus :</strong>{' '}
                  {plan.scope.includedTime}
                </p>
              </div>
              <motion.div
                className="mt-8"
                whileHover={reduce ? undefined : { scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/devis"
                  className={`block rounded-xl py-3 text-center text-sm font-semibold text-white transition ${
                    plan.highlighted
                      ? 'bg-violet-600 hover:bg-violet-700'
                      : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  Demander un devis
                </Link>
              </motion.div>
            </article>
          </motion.li>
        ))}
      </ul>

      <FadeIn className="mt-16" y={12}>
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          Périmètre par palier
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {maintenancePlans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-sm"
            >
              <h3 className="font-display font-semibold text-slate-900">{plan.name}</h3>
              <p className="mt-3 font-medium text-emerald-800">Inclus</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                {plan.scope.inScope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-4 font-medium text-amber-800">Hors scope</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600">
                {plan.scope.outOfScope.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn className="mt-16 rounded-2xl border border-violet-200 bg-violet-50/50 p-8" y={12}>
        <h2 className="font-display text-xl font-semibold text-slate-900">
          Premium — ordres de grandeur
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Exemples internes pour cadrer un devis (non contractuels).
        </p>
        <ul className="mt-4 space-y-3 text-sm">
          {premiumPricingExamples.map((ex) => (
            <li
              key={ex.label}
              className="flex flex-wrap justify-between gap-2 border-b border-violet-100 pb-3 last:border-0"
            >
              <span className="text-slate-700">{ex.label}</span>
              <span className="font-semibold text-slate-900">{ex.range}</span>
            </li>
          ))}
        </ul>
      </FadeIn>

      <FadeIn className="mt-12" y={12}>
        <h2 className="font-display text-xl font-semibold text-slate-900">
          Facturation
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
          {billingNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </FadeIn>

      <FadeIn className="mx-auto mt-12 max-w-xl text-center text-sm text-slate-500" y={12}>
        Tarifs indicatifs par mois pour un site dont nous assurons l’hébergement.
        Ajustables selon volumétrie et outils.
      </FadeIn>
    </div>
  )
}

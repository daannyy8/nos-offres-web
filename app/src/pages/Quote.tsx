import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import { sites } from '../data/sites'
import { usePageMeta } from '../hooks/usePageMeta'

const COMPANY_TYPES = [
  { value: '', label: 'Sélectionnez…' },
  { value: 'tpe', label: 'TPE' },
  { value: 'pme', label: 'PME' },
  { value: 'association', label: 'Association' },
  { value: 'independant', label: 'Indépendant / freelance' },
  { value: 'autre', label: 'Autre' },
]

function buildMessage(values: {
  companyName: string
  companyType: string
  phone: string
  projectType: string
  maintenanceInterest: boolean
  specifics: string
}): string {
  const lines = [
    `Raison sociale / nom : ${values.companyName || '—'}`,
    `Type d’entreprise : ${values.companyType || '—'}`,
    `Téléphone : ${values.phone || '—'}`,
    `Type de projet souhaité : ${values.projectType || '—'}`,
    `Intéressé par un abonnement maintenance : ${values.maintenanceInterest ? 'oui' : 'non'}`,
    '',
    'Demandes spécifiques :',
    values.specifics || '—',
  ]
  return lines.join('\n')
}

function StaggerField({
  children,
  index,
  reduce,
}: {
  children: ReactNode
  index: number
  reduce: boolean | null | undefined
}) {
  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduce ? 0 : 0.08 + index * 0.045,
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export function Quote() {
  const [searchParams] = useSearchParams()
  const defaultProject = searchParams.get('offer') ?? ''
  const reduce = useReducedMotion()

  usePageMeta({
    title: 'Demander un devis',
    description:
      'Formulaire de contact pour votre projet web : vitrine, e-commerce ou sur mesure.',
    path: '/devis',
  })

  const [companyName, setCompanyName] = useState('')
  const [companyType, setCompanyType] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [projectType, setProjectType] = useState(defaultProject)
  const [maintenanceInterest, setMaintenanceInterest] = useState(false)
  const [specifics, setSpecifics] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  )
  const [errorMsg, setErrorMsg] = useState('')

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
    | string
    | undefined
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL as string | undefined

  const projectLabels = useMemo(() => {
    const map: Record<string, string> = {}
    for (const s of sites) {
      map[s.id] = s.name
    }
    return map
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setErrorMsg('')
    setStatus('loading')

    const message = buildMessage({
      companyName,
      companyType:
        COMPANY_TYPES.find((c) => c.value === companyType)?.label ??
        companyType,
      phone,
      projectType:
        projectLabels[projectType] ?? (projectType || 'Non précisé'),
      maintenanceInterest,
      specifics,
    })

    const subject = `Demande de devis — ${companyName || 'Sans nom'}`

    if (accessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject,
            name: companyName || 'Contact',
            email,
            message,
            from_name: companyName || email,
            botcheck: '',
          }),
        })
        const data = await res.json()
        if (data.success) {
          setStatus('success')
          return
        }
        setErrorMsg(data.message || 'Envoi refusé.')
        setStatus('error')
        return
      } catch {
        setErrorMsg('Erreur réseau. Réessayez ou utilisez le lien email.')
        setStatus('error')
        return
      }
    }

    if (contactEmail) {
      const body = encodeURIComponent(
        `${message}\n\n---\nRépondre à : ${email}`,
      )
      const sub = encodeURIComponent(subject)
      window.location.href = `mailto:${contactEmail}?subject=${sub}&body=${body}`
      setStatus('success')
      return
    }

    setErrorMsg(
      'Configurez VITE_WEB3FORMS_ACCESS_KEY ou VITE_CONTACT_EMAIL dans un fichier .env (voir .env.example).',
    )
    setStatus('error')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <FadeIn>
        <p className="text-xs font-medium uppercase tracking-wider text-violet-600">
          Devis
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Demander un devis
        </h1>
        <p className="mt-3 text-slate-600">
          Décrivez votre contexte et vos besoins. Nous revenons vers vous avec une
          proposition adaptée.
        </p>
      </FadeIn>

      {!accessKey && !contactEmail && (
        <motion.div
          className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          initial={reduce ? undefined : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <strong>Configuration requise :</strong> ajoutez{' '}
          <code className="rounded bg-amber-100 px-1">VITE_WEB3FORMS_ACCESS_KEY</code>{' '}
          (recommandé,{' '}
          <a
            href="https://web3forms.com"
            className="underline"
            target="_blank"
            rel="noreferrer"
          >
            web3forms.com
          </a>
          ) ou <code className="rounded bg-amber-100 px-1">VITE_CONTACT_EMAIL</code>{' '}
          pour un envoi via votre messagerie.
        </motion.div>
      )}

      {status === 'success' ? (
        <motion.div
          className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
          initial={reduce ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <p className="font-display text-lg font-semibold text-emerald-900">
            {accessKey
              ? 'Message envoyé. Nous vous répondons sous peu.'
              : 'Votre client de messagerie devrait s’ouvrir avec le message prérempli.'}
          </p>
          <motion.div
            className="mt-6"
            whileHover={reduce ? undefined : { scale: 1.03 }}
          >
            <Link
              to="/"
              className="inline-block font-medium text-violet-600 underline-offset-4 hover:underline"
            >
              ← Retour à l’accueil
            </Link>
          </motion.div>
        </motion.div>
      ) : (
        <motion.form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          aria-label="Formulaire de devis"
          initial={reduce ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <input
            type="text"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
          />

          <StaggerField index={0} reduce={reduce}>
            <div>
              <label
                htmlFor="companyName"
                className="block text-sm font-medium text-slate-700"
              >
                Raison sociale ou nom
              </label>
              <input
                id="companyName"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
                autoComplete="organization"
              />
            </div>
          </StaggerField>

          <StaggerField index={1} reduce={reduce}>
            <div>
              <label
                htmlFor="companyType"
                className="block text-sm font-medium text-slate-700"
              >
                Type d’entreprise
              </label>
              <select
                id="companyType"
                value={companyType}
                onChange={(e) => setCompanyType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
              >
                {COMPANY_TYPES.map((o) => (
                  <option key={o.value || 'empty'} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </StaggerField>

          <StaggerField index={2} reduce={reduce}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
                  autoComplete="email"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-slate-700"
                >
                  Téléphone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
                  autoComplete="tel"
                />
              </div>
            </div>
          </StaggerField>

          <StaggerField index={3} reduce={reduce}>
            <div>
              <label
                htmlFor="projectType"
                className="block text-sm font-medium text-slate-700"
              >
                Type de projet envisagé
              </label>
              <select
                id="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
              >
                <option value="">Non défini / à discuter</option>
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </StaggerField>

          <StaggerField index={4} reduce={reduce}>
            <div className="flex items-start gap-3">
              <input
                id="maintenance"
                type="checkbox"
                checked={maintenanceInterest}
                onChange={(e) => setMaintenanceInterest(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-violet-600 transition focus:ring-violet-500"
              />
              <label htmlFor="maintenance" className="text-sm text-slate-700">
                Je souhaite des informations sur les{' '}
                <Link
                  to="/maintenance"
                  className="font-medium text-violet-600 transition hover:underline"
                >
                  abonnements maintenance
                </Link>
                .
              </label>
            </div>
          </StaggerField>

          <StaggerField index={5} reduce={reduce}>
            <div>
              <label
                htmlFor="specifics"
                className="block text-sm font-medium text-slate-700"
              >
                Demandes spécifiques, délais, contraintes
              </label>
              <textarea
                id="specifics"
                rows={5}
                value={specifics}
                onChange={(e) => setSpecifics(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 outline-none transition-shadow duration-200 focus:ring-2 focus:ring-violet-500/30"
                placeholder="Ex. : intégration d’un outil tiers, charte graphique existante, échéance…"
              />
            </div>
          </StaggerField>

          {status === 'error' && errorMsg && (
            <motion.p
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {errorMsg}
            </motion.p>
          )}

          <StaggerField index={6} reduce={reduce}>
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:opacity-60"
              whileHover={reduce || status === 'loading' ? undefined : { scale: 1.02, y: -1 }}
              whileTap={reduce || status === 'loading' ? undefined : { scale: 0.98 }}
            >
              {status === 'loading' ? 'Envoi…' : 'Envoyer la demande'}
            </motion.button>
          </StaggerField>
        </motion.form>
      )}
    </div>
  )
}

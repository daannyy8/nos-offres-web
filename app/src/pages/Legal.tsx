import { Link } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'
import { getSiteConfig } from '../data/siteConfig'
import { usePageMeta } from '../hooks/usePageMeta'

type LegalKind = 'mentions' | 'privacy' | 'cgv'

const TITLES: Record<LegalKind, string> = {
  mentions: 'Mentions légales',
  privacy: 'Politique de confidentialité',
  cgv: 'Conditions générales de vente',
}

const DESCRIPTIONS: Record<LegalKind, string> = {
  mentions: 'Éditeur, hébergeur et responsable de publication du site.',
  privacy: 'Données personnelles, cookies et mesure d’audience (RGPD).',
  cgv: 'Conditions applicables aux prestations de création de sites et maintenance.',
}

export function Legal({ kind }: { kind: LegalKind }) {
  const cfg = getSiteConfig()
  const { legal, contactEmail } = cfg
  const title = TITLES[kind]

  usePageMeta({
    title,
    description: DESCRIPTIONS[kind],
    path:
      kind === 'mentions'
        ? '/mentions-legales'
        : kind === 'privacy'
          ? '/politique-confidentialite'
          : '/cgv',
  })

  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <FadeIn>
        <Link
          to="/"
          className="text-sm font-medium text-violet-600 hover:underline"
        >
          ← Accueil
        </Link>
        <h1 className="font-display mt-6 text-3xl font-semibold text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Document type à personnaliser avec vos informations réelles (variables{' '}
          <code className="rounded bg-slate-100 px-1">VITE_LEGAL_*</code> dans{' '}
          <code className="rounded bg-slate-100 px-1">.env</code>).
        </p>
      </FadeIn>

      <div className="prose prose-slate mt-10 max-w-none text-sm leading-relaxed text-slate-700">
        {kind === 'mentions' && (
          <>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Éditeur du site
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Raison sociale :</strong> {legal.publisherName}
              </li>
              <li>
                <strong>Forme :</strong> {legal.legalForm}
              </li>
              <li>
                <strong>Adresse :</strong> {legal.address}
              </li>
              <li>
                <strong>SIRET :</strong> {legal.siret}
              </li>
              <li>
                <strong>Responsable de publication :</strong> {legal.director}
              </li>
              {contactEmail && (
                <li>
                  <strong>Contact :</strong>{' '}
                  <a href={`mailto:${contactEmail}`} className="text-violet-600">
                    {contactEmail}
                  </a>
                </li>
              )}
            </ul>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Hébergement
            </h2>
            <p className="mt-2">
              <strong>{legal.hostName}</strong>
              <br />
              {legal.hostAddress}
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Propriété intellectuelle
            </h2>
            <p className="mt-2">
              L’ensemble du site (textes, visuels, structure) est protégé. Toute
              reproduction sans autorisation est interdite. Les démonstrations
              interactives utilisent des contenus fictifs à titre d’exemple.
            </p>
          </>
        )}

        {kind === 'privacy' && (
          <>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Données collectées
            </h2>
            <p className="mt-2">
              Via le formulaire de devis : identité, coordonnées, description du
              projet. Base légale : mesures précontractuelles et intérêt légitime
              à répondre à votre demande.
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Durée de conservation
            </h2>
            <p className="mt-2">
              Données de contact conservées le temps de la relation commerciale puis
              archivées selon obligations légales (comptabilité, litiges).
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Cookies
            </h2>
            <p className="mt-2">
              Cookies techniques nécessaires au fonctionnement. Cookies de mesure
              d’audience (Google Analytics) uniquement si vous les acceptez via le
              bandeau et si <code>VITE_GA_MEASUREMENT_ID</code> est configuré.
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Vos droits
            </h2>
            <p className="mt-2">
              Accès, rectification, effacement, opposition, limitation, portabilité
              — contactez-nous
              {contactEmail ? (
                <>
                  {' '}
                  à{' '}
                  <a href={`mailto:${contactEmail}`} className="text-violet-600">
                    {contactEmail}
                  </a>
                </>
              ) : (
                ' via le formulaire de devis'
              )}
              . Réclamation possible auprès de la CNIL (cnil.fr).
            </p>
          </>
        )}

        {kind === 'cgv' && (
          <>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Objet
            </h2>
            <p className="mt-2">
              Les présentes conditions encadrent les prestations de conception de
              sites web, applications et abonnements de maintenance proposés sur ce
              site. Devis détaillé validé par le client avant tout démarrage.
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Tarifs & paiement
            </h2>
            <p className="mt-2">
              Tarifs affichés indicatifs. Le devis signé fait foi. Acompte possible
              à la commande, solde à la livraison ou selon échéancier convenu.
              Retard de paiement : pénalités légales applicables.
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Maintenance
            </h2>
            <p className="mt-2">
              Périmètre par palier décrit sur la page{' '}
              <Link to="/maintenance" className="text-violet-600 hover:underline">
                Abonnements maintenance
              </Link>
              . Hors forfait facturé sur devis ou taux horaire prévu au contrat.
            </p>
            <h2 className="font-display mt-8 text-lg font-semibold text-slate-900">
              Propriété & garanties
            </h2>
            <p className="mt-2">
              Transfert des droits sur le livrable après paiement intégral. Le client
              garantit disposer des droits sur les contenus fournis. Garantie de
              conformité au périmètre du devis ; évolutions hors scope = nouveau devis.
            </p>
          </>
        )}
      </div>
    </div>
  )
}

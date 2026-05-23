import { Link } from 'react-router-dom'
import { getSiteConfig } from '../data/siteConfig'

export function SiteFooter() {
  const { contactEmail } = getSiteConfig()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-slate-500">
            Tarifs indicatifs — devis personnalisé après échange. © {year}
          </p>
          <nav
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
            aria-label="Liens pied de page"
          >
            <Link to="/realisations" className="hover:text-violet-700">
              Réalisations
            </Link>
            <Link to="/maintenance" className="hover:text-violet-700">
              Maintenance
            </Link>
            {contactEmail ? (
              <a href={`mailto:${contactEmail}`} className="hover:text-violet-700">
                {contactEmail}
              </a>
            ) : (
              <Link to="/devis" className="hover:text-violet-700">
                Devis
              </Link>
            )}
          </nav>
        </div>
      </div>
    </footer>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { getSiteConfig } from '../data/siteConfig'
import { Analytics } from './Analytics'
import { CookieConsent } from './CookieConsent'
import { PageTransition } from './PageTransition'
import { SiteFooter } from './SiteFooter'

export function Layout() {
  const reduce = useReducedMotion()
  const { brand } = getSiteConfig()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'text-violet-700'
        : 'text-slate-600 hover:text-slate-900'
    }`

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
      <Analytics />
      <motion.header
        initial={reduce ? undefined : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <motion.div whileHover={reduce ? undefined : { scale: 1.02 }}>
            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-tight text-slate-900 transition-colors hover:text-violet-800"
            >
              {brand}
            </Link>
          </motion.div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <NavLink to="/" end className={linkClass}>
              Accueil
            </NavLink>
            <NavLink to="/realisations" className={linkClass}>
              Réalisations
            </NavLink>
            <NavLink to="/maintenance" className={linkClass}>
              Maintenance
            </NavLink>
            <NavLink to="/devis" className={linkClass}>
              Devis
            </NavLink>
          </nav>
        </div>
      </motion.header>
      <main className="flex-1">
        <PageTransition />
      </main>
      <SiteFooter />
      <CookieConsent />
    </div>
  )
}

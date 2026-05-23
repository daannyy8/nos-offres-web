import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type DemoShellProps = {
  title: string
  offerId: string
  embedSrc: string
}

export function DemoShell({ title, offerId, embedSrc }: DemoShellProps) {
  const navigate = useNavigate()

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') navigate(-1)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [navigate])

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 pt-[env(safe-area-inset-top)]">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-slate-950/95 px-3 py-2.5 backdrop-blur-md sm:px-4">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-violet-300">
            Démo interactive — {title}
          </p>
          <p className="truncate text-[11px] text-slate-400">
            Navigation réelle dans le site · Échap pour revenir
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          <Link
            to={`/site/${offerId}`}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:bg-white/10 sm:text-sm"
          >
            Fiche offre
          </Link>
          <Link
            to="/"
            className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-100 sm:text-sm"
          >
            Quitter
          </Link>
        </div>
      </header>

      <iframe
        title={`Démo ${title}`}
        src={embedSrc}
        className="min-h-0 w-full flex-1 border-0 bg-white touch-pan-y"
        referrerPolicy="no-referrer-when-downgrade"
        allow="fullscreen"
      />
    </div>
  )
}

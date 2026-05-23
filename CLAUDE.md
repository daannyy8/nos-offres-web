# CLAUDE.md — Nos offres web

Contexte pour **Claude Code** et assistants travaillant sur ce dépôt.

## Objectif

**Vitrine commerciale** pour une activité de **création de sites** : offres par type de projet (fourchettes €), **démonstrations = mini-sites HTML/CSS statiques** servis depuis `public/demos/<offre>/` et affichés en **iframe plein écran** sur `/demo/:offerId`, **abonnements maintenance**, **formulaire de devis** (email). UI en **français**, thème **clair**.

## Structure utile

| Chemin | Rôle |
|--------|------|
| `app/` | Application Vite + React + TypeScript |
| `app/src/data/sites.ts` | Offres projet |
| `app/src/data/maintenance.ts` | Abonnements + périmètre / facturation |
| `app/src/data/siteConfig.ts` | Marque & légal (variables `VITE_*`) |
| `app/src/data/realisations.ts` | Galerie `/realisations` |
| `app/src/hooks/usePageMeta.ts` | SEO (titre, description, OG) |
| `app/src/pages/Legal.tsx` | Mentions, confidentialité, CGV |
| `app/src/pages/Realisations.tsx` | Portfolio démos |
| `app/src/components/CookieConsent.tsx` | Bandeau RGPD |
| `app/src/components/Analytics.tsx` | GA4 si consentement |
| `app/public/demos/<offre>/` | Mini-sites HTML/CSS/JS |
| `app/scripts/generate-sitemap.mjs` | `robots.txt` + `sitemap.xml` au build |
| `roadmap.md` | Phases projet |
| `TESTING.md` | Checklist tests manuels |
| `app/DEPLOY.md` | Mise en ligne |
| `app/.env.example` | Variables d’environnement |

## Routes

`/`, `/site/:siteId`, `/demo/:offerId` (hors layout), `/realisations`, `/devis`, `/maintenance`, `/mentions-legales`, `/politique-confidentialite`, `/cgv`

## Stack

Vite, React 19, TypeScript, react-router-dom, Tailwind CSS v4, Framer Motion.

## Commandes (depuis `app/`)

```bash
npm install
npm run dev
npm run build    # inclut génération sitemap
npm run preview
npm run lint
npm run sitemap  # régénère robots/sitemap seuls
```

## Devis par email

Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`) ou mailto (`VITE_CONTACT_EMAIL`). Voir `Quote.tsx`.

## Démos

`vitrine-simple` — *Le Fournil du Marché* ; `vitrine-avancee` — *Mécanique Perrin* ; `ecommerce-basique` — *Lissé Atelier* ; `ecommerce-complet` — *Nordline* ; `sur-mesure-saas` — *Northdesk*.

---

*Mettre à jour ce fichier quand la structure ou les flux changent.*

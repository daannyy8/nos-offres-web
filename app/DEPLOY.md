# Mise en ligne

Build depuis `app/` :

```bash
npm install
npm run build
```

Le dossier `dist/` contient le site statique (app React + `demos/` + `robots.txt` + `sitemap.xml`).

## Variables d’environnement (build)

Copier `.env.example` vers `.env` et renseigner au minimum :

- `VITE_SITE_URL` — URL publique (ex. `https://votre-domaine.fr`) pour SEO et sitemap
- `VITE_WEB3FORMS_ACCESS_KEY` ou `VITE_CONTACT_EMAIL`
- `VITE_LEGAL_*` — mentions légales
- `VITE_GA_MEASUREMENT_ID` — optionnel (Analytics après consentement cookies)

## Hébergeurs supportés

Fichiers fournis :

- **Vercel** : `vercel.json` (SPA fallback)
- **Netlify** : `netlify.toml`
- **Cloudflare Pages** : build command `npm run build`, output `dist`, même règle SPA que Netlify

## Domaine & HTTPS

Configuré côté hébergeur (certificat Let’s Encrypt automatique sur Vercel/Netlify/Cloudflare).

## Après déploiement

1. Vérifier `https://votre-domaine.fr/robots.txt` et `/sitemap.xml`
2. Soumettre le sitemap dans Google Search Console
3. Tester le formulaire de devis en production

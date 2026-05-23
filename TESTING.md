# Checklist de tests manuels

À exécuter après chaque déploiement ou grosse modification (`cd app && npm run dev` en local).

## Navigation vitrine

- [ ] Accueil `/` — cartes offres, liens Détail / Démo
- [ ] `/realisations` — 5 cartes, liens démo et offre
- [ ] `/site/:id` — les 5 offres s’affichent ; 404 pour id invalide
- [ ] `/maintenance` — 3 paliers, périmètre, facturation
- [ ] `/devis` — formulaire, validation email obligatoire
- [ ] `/mentions-legales`, `/politique-confidentialite`, `/cgv`
- [ ] Footer — tous les liens

## Démos plein écran

Pour chaque `/demo/vitrine-simple`, `vitrine-avancee`, `ecommerce-basique`, `ecommerce-complet`, `sur-mesure-saas` :

- [ ] Iframe charge l’accueil
- [ ] Navigation interne (2–3 pages par démo)
- [ ] Boutons Quitter / Fiche offre
- [ ] Touche Échap
- [ ] **Mobile** : scroll dans l’iframe, barre du haut lisible, pas de débordement horizontal

## E-commerce démos

- [ ] Lissé Atelier : ajout panier, page panier
- [ ] Nordline : ajout panier, panier, compte

## Formulaire devis

- [ ] Sans `.env` : message de configuration
- [ ] Avec `VITE_WEB3FORMS_ACCESS_KEY` : envoi OK + email reçu
- [ ] Avec `VITE_CONTACT_EMAIL` seul : ouverture client mail

## Cookies & SEO

- [ ] Bandeau cookies affiché une fois, choix mémorisé
- [ ] Titre d’onglet change selon la page
- [ ] `view-source` ou inspecteur : meta description présente

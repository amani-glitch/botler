# Botler 360 — Documentation de lancement

Ce dépôt contient le site marketing de Botler™, construit autour d'une application React optimisée pour le SEO statique et le multi-secteur. Ce document détaille la pile technique, la structure du projet et les étapes pour installer, lancer et déployer le site.

## Stack technique

- **React 19 + React Router DOM 7** pour le routage monopage et la navigation sectorielle.
- **Vite 6** comme bundler/serveur de développement (ES Modules, HMR).
- **Tailwind CSS 4** avec la librairie de composants [shadcn/ui] (voir `components.json`) pour le design system.
- **React Helmet Async** pour la gestion des balises `<head>` et l'intégration SEO.
- **Prérendering Puppeteer** via `@prerenderer/rollup-plugin` pour générer du HTML statique dans `dist/`.
- **Google Analytics 4** (voir `src/components/Analytics.jsx`) pour le suivi des pages.
- Utilitaires maison : hooks (`src/hooks`), helpers SEO (`src/utils/seoUtils.js`, `schemaUtils.js`) et outils responsive (`src/utils/mobileOptimizations.js`, `src/components/ResponsiveContainer.jsx`).

## Prérequis

- **Node.js ≥ 20** (Vite 6 et React 19 l'exigent). Vérifier avec `node -v`.
- **pnpm 10** activé via `corepack` (le projet embarque un `packageManager` ciblant pnpm).  
  ```bash
  corepack enable
  corepack prepare pnpm@10 --activate
  ```
- Facultatif : `npm` ou `yarn` peuvent fonctionner mais la résolution de versions est testée avec pnpm.

## Installation & lancement local

1. Cloner le dépôt et se placer dans le dossier.
2. Installer les dépendances :
   ```bash
   pnpm install
   ```
3. Configurer l'environnement :
   - `/.env.development` activé par défaut (variables : `VITE_ENV`, `VITE_SHOW_DEV_TOOLS`, `VITE_DEV_TOOLS_ENABLED`, `VITE_LOG_LEVEL`).
   - Adapter `/.env.production` lors du déploiement (mêmes clés, valeurs adaptées).
4. Démarrer le serveur de développement :
   ```bash
   pnpm dev
   ```
   Cette commande lance désormais **Vite** *et* le serveur d'audit (`server/index.js`) en parallèle.  
   Le site est accessible sur `http://localhost:5173` (ou port indiqué par Vite) et l'API d'audit écoute sur `http://localhost:5055`.

## Service d'audit automatique (Lighthouse + Puppeteer)

L'audit en temps réel exposé sur `/audit-site-web` repose sur un service Node dédié (répertoire `server/`). Ce service :

- lance Chrome headless via **Puppeteer** pour charger l'URL fournie, collecter les ressources réseau et extraire le texte principal ;
- exécute **Lighthouse** en mode mobile puis desktop via `lighthouse` + `chrome-launcher` pour récupérer LCP, CLS, TBT, score Performance et Accessibilité ;
- inspecte les headers HTTPS/SSL, la présence de `robots.txt` / `sitemap.xml`, ainsi que les CTA/formulaires visibles ;
- optionnellement appelle **OpenAI** (si `OPENAI_API_KEY` est défini côté serveur) pour générer les scores de lisibilité, clarté et cohérence avec des recommandations personnalisées.

### Variables d'environnement utiles

| Variable | Description |
| --- | --- |
| `AUDIT_SERVER_PORT` | Port HTTP du serveur d'audit (`5055` par défaut). |
| `AUDIT_ALLOW_ORIGIN` | Origine autorisée pour CORS (ex : `https://www.botler360.com`). Laisser vide pour désactiver l'en-tête. |
| `AUDIT_TIMEOUT_MS` | Timeout de la route `/api/audit` (défaut 240000 ms). |
| `AUDIT_NAVIGATION_TIMEOUT` | Timeout de navigation Puppeteer/Lighthouse (défaut 45000 ms). |
| `AUDIT_AI_TEXT_LIMIT` | Nombre max de caractères envoyés à OpenAI (défaut 7000). |
| `OPENAI_API_KEY` | Clé OpenAI utilisée uniquement pour l'analyse qualitative. |
| `OPENAI_MODEL` | Modèle OpenAI (défaut `gpt-4o-mini`). |
| `VITE_AUDIT_API_URL` | URL appelée par le front (défaut `/api/audit`, utile pour pointer vers `http://localhost:5055/api/audit` en développement). |
| `VITE_INTAKE_API_URL` | Endpoint interne qui file les leads dans le job d'automatisation (`http://localhost:5055/api/intake/lead` en dev). |
| `VITE_AUDIT_EMAIL_URL` | Endpoint REST utilisé pour l'envoi du PDF à l'utilisateur (`/api/audit/email-report`). |
| `GOOGLE_SERVICE_ACCOUNT_KEY_PATH` | Chemin vers la clé JSON (Drive + Gmail). |
| `INTAKE_DRIVE_FOLDER_ID` | ID du dossier dans un Shared Drive où stocker les ZIP générés. |
| `EMAIL_IMPERSONATE_USER` | Adresse email (compte Google Workspace) autorisée pour l'envoi via Gmail API. |
| `EMAIL_FROM` / `EMAIL_FROM_NAME` | Adresse et nom expéditeur visibles par l'utilisateur. |

### Lancer l'API d'audit en local

- `pnpm dev` lance automatiquement Vite et `node server/index.js` (via `run-p`).  
  Vérifiez les variables des fichiers `.env.development` pour `OPENAI_API_KEY`, `AUDIT_ALLOW_ORIGIN` et `VITE_AUDIT_API_URL`.
- Vous pouvez démarrer uniquement l'API via :
  ```bash
  pnpm audit:server
  ```
  Utile pour les tests Postman/cURL ou pour brancher une intégration externe.

> En production, déployez `server/index.js` sur Node 20+, exposez `OPENAI_API_KEY` et `AUDIT_ALLOW_ORIGIN`, puis pointez `VITE_AUDIT_API_URL` (ex: `/api/audit`) vers cette instance. L'audit n'utilise aucune API payante autre que votre clé OpenAI.

### Collecte des leads & suivi

- Les champs `nom`, `prénom`, `email` saisis sur `/audit-site-web` sont envoyés vers le même Google Sheet que la page de contact via le script déclaré dans `src/config/forms.js`. La colonne `rapport` est renseignée à `true` après un audit réussi (et `false` en cas d'échec).
- Après chaque audit, le PDF est téléchargé localement **et** envoyé par email (via Gmail API) à l'adresse saisie par l’utilisateur. Configurez `EMAIL_IMPERSONATE_USER`, `EMAIL_FROM` et `EMAIL_FROM_NAME`, et assurez-vous que le service account dispose de la délégation nécessaire (Gmail API + domaine). 
- Parallèlement, le job `server/intake` génère un ZIP (deepsearch + assets) et le stocke dans votre Shared Drive (`INTAKE_DRIVE_FOLDER_ID`).

## Scripts npm disponibles

| Commande | Description |
| --- | --- |
| `pnpm dev` | Serveur de développement Vite avec HMR. |
| `pnpm build` | Génère le sitemap puis construit et pré-rend les routes définies dans `vite.config.js`. |
| `pnpm build:dev` | Build de test en mode développement. |
| `pnpm preview` | Prévisualise la build locale (`dist/`). |
| `pnpm serve` | Sert `dist/` via `serve -s dist` (utile pour un hébergement simple). |
| `pnpm generate-sitemap` | Reconstruit `public/sitemap.xml` et les pages sitemap HTML. |
| `pnpm check-canonicals` | Vérifie les URL canoniques via `src/utils/canonicalChecker.js`. |
| `pnpm test-sitemap` | Valide la structure du sitemap généré. |
| `pnpm seo-check` | Enchaîne generation sitemap + vérifications canoniques + tests sitemap. |
| `pnpm lint` | Lint du projet avec ESLint 9. |

## Structure du projet

```
.
├── public/                 # Assets statiques (images, vidéos, sitemap, robots.txt…)
├── src/
│   ├── App.jsx             # Composition principale, routes React Router
│   ├── main.jsx            # Point d'entrée, HelmetProvider, évènement 'prerender-ready'
│   ├── components/
│   │   ├── Header.jsx, Footer.jsx, LanguageSelector.jsx…
│   │   ├── SEO.jsx, JsonLd.jsx             # Composants SEO
│   │   ├── Analytics.jsx                   # GA4 page view tracking
│   │   ├── ResponsiveContainer.jsx         # Aides responsive
│   │   └── ui/                             # Bibliothèque shadcn/ui adaptée au projet
│   ├── contexts/LanguageContext.jsx        # Gestion FR/EN avec persistance localStorage
│   ├── dev/                                # Outils développeur (chargés uniquement en dev)
│   ├── hooks/                              # Hooks personnalisés (`useTranslation`, `useMobile`, …)
│   ├── pages/                              # Pages sectorielles et formulaires (Home, Tourisme, etc.)
│   ├── scripts/                            # Scripts Node pour SEO (sitemap, tests, prerender)
│   ├── styles/                             # Feuilles CSS personnalisées
│   ├── translations/translations.js        # Contenus FR/EN centralisés
│   └── utils/                              # Fonctions utilitaires (SEO, médias, mobile…)
├── dist/                   # Build générée (ne pas versionner, sauf besoins spécifiques)
├── components.json         # Configuration shadcn/ui
└── vite.config.js          # Config Vite + prerenderer Puppeteer
```

## Pages & routage

Les routes déclarées dans `src/App.jsx` et prérendues lors du build :

- `/` – Accueil multi-secteurs.
- `/tourisme`, `/viticulture`, `/restaurants`, `/boulangerie`, `/immobilier`, `/hebergements` – Pages métier avec contenus dédiés et vidéos.
- `/solutions` – Présentation des solutions digitales Botler™.
- `/demo` – Page de démonstration et vidéos.
- `/contact` – Formulaire de contact (envoi vers Google Sheets + upload GCS).
- `/responsive-demo` – Sandbox responsive (chargée en lazy).
- `/dev` – Page d’outils développeurs, disponible uniquement en environnement de développement (`NODE_ENV=development`).

Chaque page importe le composant `SEO` pour les métadonnées, du contenu multilingue depuis `translations.js` et des composants UI provenant de `src/components/ui`.

## Composants transverses

- **Layout** : `Header`, `Footer`, `ScrollToTop`, `ResponsiveContainer`, `ErrorBoundary`.
- **Langues** : `LanguageProvider` + `LanguageSelector` offrent le switch FR/EN avec persistance.
- **SEO** : `SEO.jsx`, `JsonLd.jsx` et `src/components/JsonLdTester.jsx` gèrent métadonnées, schema.org et validation.
- **Analytics** : `src/components/Analytics.jsx` envoie les `page_view` à GA4 (adapter l’ID ou externaliser dans une variable d’environnement).
- **Formulaires** : intégration `react-hook-form` + `@hookform/resolvers` pour la validation; composants UI dans `src/components/ui/form.jsx`.
- **Responsive** : hooks `useResponsive`, `useMobile` et `mobileOptimizations.js` optimisent l’expérience mobile.

## Localisation & contenus

- Les textes FR/EN sont centralisés dans `src/translations/translations.js`.
- `useTranslation` fournit un accès simple dans les composants.
- Les médias (vidéos sectorielles, visuels) sont stockés dans `public/` et référencés par les pages.

## Automatisation SEO

- `src/scripts/generateSitemap.js` produit `public/sitemap.xml`, `plan-du-site.html` et des variantes simplifiées.
- `src/utils/canonicalChecker.js` et `src/scripts/testSitemap.js` valident les URL/canoniques.
- La commande `pnpm build` exécute automatiquement la génération du sitemap avant le bundle.
- Des fichiers statiques (`public/plan-du-site.html`, `public/robots.txt`) sont prêts pour la mise en production.

## Déploiement

1. Construire le projet :
   ```bash
   pnpm build
   ```
   - Génère/valide le sitemap.
   - Crée un bundle optimisé avec une version prérendue de chaque route dans `dist/`.
2. Vérifier la build :
   ```bash
   pnpm preview
   ```
3. Déployer `dist/` sur l’hébergement statique de votre choix (Netlify, Vercel, Cloudflare Pages, S3 + CDN, etc.).
   - Pour un serveur Node minimaliste, `pnpm serve` sert le dossier via `serve -s dist`.
4. Mettre à jour `/.env.production` si vous souhaitez activer les DevTools ou modifier les logs (par défaut tout est désactivé en production).

## Maintenance & bonnes pratiques

- Lancer `pnpm seo-check` avant chaque mise en production pour garantir la cohérence des canoniques/sitemaps.
- Lancer `pnpm lint` pour garder un code propre et conforme aux règles ESLint.
- Vérifier que les nouvelles pages sont ajoutées à :
  - `vite.config.js` (`prerenderRoutes`) pour bénéficier du prerendering.
  - `src/utils/seoUtils.js` pour les métadonnées.
  - `public/robots.txt` / `sitemap` si nécessaire.
- Mettre à jour `src/translations/translations.js` lors de l’ajout de contenu ou de nouvelles langues.
- Documenter dans `components.json` tout ajout de composants shadcn afin de garder la bibliothèque alignée.

## Outils développeur

- Le dossier `src/dev/` expose un loader (`DevToolsLoader.jsx`), un panneau de contrôle et un testeur de JSON-LD.
- Les outils sont contrôlés par `VITE_SHOW_DEV_TOOLS` / `VITE_DEV_TOOLS_ENABLED` et ne sont jamais chargés en production (route `/dev` ignorée).

## Ressources utiles

- **Vite** : https://vite.dev/guide/
- **React Router** : https://reactrouter.com/en/main/start/tutorial
- **shadcn/ui** : https://ui.shadcn.com

Pour toute contribution, veillez à créer une branche, documenter vos changements et exécuter les scripts de qualité avant ouverture de merge/pull request.

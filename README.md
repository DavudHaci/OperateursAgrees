# Opérateurs Agréés · Guide des Opérateurs Agréés ANJ en France

Portail d'information indépendant, rigoureux et 100% conforme à la législation française et aux règles publicitaires de **Google Ads (Politique relative aux jeux d'argent et de hasard en France)**.

Ce site référence exclusivement les opérateurs titulaires d'un agrément officiel délivré par l'**Autorité Nationale des Jeux (ANJ)** (anciennement ARJEL) pour les trois filières autorisées en ligne en France :
- **Paris sportifs en ligne** (agréments `-PS`)
- **Paris hippiques en ligne / Turf** (agréments `-PH`)
- **Poker en ligne** (agréments `-PO`)

Conformément à la loi n° 2010-476, les jeux de casino traditionnels en ligne (machines à sous, roulette, blackjack) ne sont pas autorisés pour des opérateurs privés en France : le site consacre une section explicative complète sur le statut légal des casinos et met en garde contre les sites illégaux offshore.

---

## Conformité stricte Google Ads & Réglementation française

Le site intègre nativement l'ensemble des exigences de conformité exigées lors de l'examen de certification Google Ads pour la France :

1. **Avertissement sanitaire légal et obligatoire (Décret n° 2020-1349) :**
   > « *Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur joueurs-info-service.fr (09 74 75 13 13 - appel non surtaxé).* »
   Présent dans le bandeau supérieur de chaque page, dans les fiches et dans le pied de page.
2. **Pictogramme et mention 18+ :** Interdiction stricte aux mineurs rappelée sur l'ensemble des parcours.
3. **Modale de vérification d'âge à la sortie :** Avant de suivre un lien sortant vers un bookmaker, l'internaute doit explicitement confirmer avoir 18 ans ou plus.
4. **Liens sortants 100% contrôlés :**
   - Chaque lien sortant pointe obligatoirement vers le nom de domaine officiel en `.fr` validé par l'ANJ.
   - Les liens partenaires comportent les attributs réglementaires `rel="sponsored noopener noreferrer"` ou `rel="noopener noreferrer"`.
   - Le script de construction (`src/build.mjs`) bloque automatiquement le build si un domaine sortant n'est pas en `.fr` ou s'il tente de rediriger vers un hôte tiers.
5. **Transparence légale (Loi LCEN & RGPD) :**
   - Mentions légales complètes (`/mentions-legales/`) avec identité de l'éditeur, SIREN/NIF, adresse, directeur de la publication et hébergeur.
   - Politique de confidentialité (`/politique-de-confidentialite/`) conforme RGPD & CNIL (stockage local de l'âge, aucun tracker intrusif).
   - Divulgation d'affiliation (`/transparence-affiliation/`) conforme aux règles ARPP et au Code de la consommation.
   - Guide sur le jeu responsable (`/jeu-responsable/`), l'interdiction de jeux ANJ (`/interdiction-de-jeux/`) et le jeu illégal (`/jeu-illegal/`).

---

## Instructions avant mise en ligne et campagne Google Ads

1. **Complétez vos coordonnées légales dans `data/site.json` :**
   - `legalName` : Raison sociale ou nom de l'éditeur
   - `siren` : Numéro SIREN ou identifiant fiscal
   - `address` : Adresse du siège social
   - `email` : Adresse courriel de contact
   - `publicUrl` : Votre nom de domaine définitif en HTTPS (ex : `https://www.operateursagrees.com`)
   - `readyToIndex` : Mettre à `true` une fois les informations saisies.
2. **Liens d'affiliation (optionnel) :**
   - Pour insérer un lien affilié sur un opérateur, renseignez le champ `affiliateUrl` dans `data/operators.json`.
   - **Règle impérative :** Le lien affilié doit obligatoirement être sur le **même domaine officiel** de l'opérateur (ex: `https://www.betclic.fr/?tag=...`).
3. **Compiler le site statique :**
   ```bash
   npm run build
   ```
   Le script génère les pages HTML optimisées, le fichier `sitemap.xml`, le fichier `robots.txt` et la page `404.html` dans le dossier `dist/`.
4. **Prévisualiser en local :**
   ```bash
   npm run preview
   ```
5. **Déploiement :**
   - Déployez la racine du projet sur Vercel (la configuration `vercel.json` est déjà prête) ou uploadez le contenu de `dist/` sur votre hébergeur.
6. **Demande de certification Google Ads (France) :**
   - Rendez-vous sur le formulaire officiel de demande d'autorisation pour les jeux d'argent de Google Ads.
   - Sélectionnez la France comme pays cible.
   - Type d'annonceur : **Agrégateur / Affilié faisant la promotion des jeux d'argent en ligne autorisés en France**.
   - Indiquez l'URL publique de votre site.
   - Vos annonces Google Ads devront cibler uniquement la France et les utilisateurs majeurs (18 ans et plus).

---

## Structure du projet

```
├── data/
│   ├── operators.json      # Données des 16 opérateurs officiels agréés ANJ
│   └── site.json           # Paramètres légaux, SEO et conformité
├── public/
│   ├── favicon.svg         # Favicon officiel
│   └── logos/              # Logos vectoriels SVG des 16 opérateurs
├── src/
│   ├── build.mjs           # Générateur statique & vérificateur de conformité
│   ├── guides.mjs          # Pages juridiques, guides ANJ et FAQ
│   ├── layout.mjs          # Gabarit HTML conforme (18+, ANJ, Joueurs Info Service)
│   ├── operators.mjs       # Logique métier et filtres de licences
│   ├── site.js             # Interactions UI (menu, filtres, modale 18+, tiroir mobile)
│   └── styles.css          # Feuille de style responsive & soignée
├── vercel.json             # Déploiement Vercel
└── package.json
```

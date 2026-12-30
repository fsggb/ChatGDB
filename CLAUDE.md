# ChatGDB : notes pour les IA qui reprennent ce dépôt

Répondre en français. Lire d'abord `README.md`. Le serveur est dans le dépôt de l'intranet (`cloudflare/src/chatgdb*.js`), pas ici.

## À ne pas défaire
- **Aucune version de Claude dans la page** (demande explicite du responsable, 30/12/2026). `prefs.modele` vaut `haiku` ou `sonnet`, jamais un identifiant
  complet. Le nom affiché (« Sonnet 5.6 ») et le prix viennent du serveur par `/chatgdb/credits` : voir `majModeles` dans `chatgdb.js`.
  Une nouvelle version de Claude ne demande donc aucune modification.
- Haiku par défaut : choix de coût (Sonnet consomme environ 20 fois plus de crédits). Ne pas changer sans demander.
- Pas de limite d'étapes ni de longueur dans la boucle de `ask()` : voulu.
- Les blocs de réflexion renvoyés par Claude sont remis tels quels dans `messages`. Ne pas les filtrer ni les modifier.

## Avant de publier
- Changer le `?v=` du fichier modifié dans `index.html`, sinon les navigateurs gardent l'ancien.
- `node --check chatgdb.js`, puis ouvrir la page et vérifier le bouton du modèle, une question, et la console.
- Pousser sur `main` publie seul (Cloudflare Workers Builds et site GitHub Pages). Contrôler ensuite la page en ligne.

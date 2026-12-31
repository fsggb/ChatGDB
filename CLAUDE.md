# ChatGDB : notes pour les IA qui reprennent ce dépôt

Répondre en français. Lire d'abord `README.md`. Le serveur est dans le dépôt de l'intranet (`cloudflare/src/chatgdb*.js`), pas ici.

## À ne pas défaire
- **Aucune version de Claude dans la page** (demande explicite du responsable, 30/12/2026). `prefs.modele` vaut `haiku` ou `sonnet`, jamais un identifiant
  complet. Le nom affiché (« Sonnet 5.6 ») et le prix viennent du serveur par `/chatgdb/credits` : voir `majModeles` dans `chatgdb.js`.
  Une nouvelle version de Claude ne demande donc aucune modification.
- Haiku par défaut : choix de coût (Sonnet consomme environ 20 fois plus de crédits). Ne pas changer sans demander.
- Pas de limite d'étapes ni de longueur dans la boucle de `ask()` : voulu.
- Les blocs de réflexion renvoyés par Claude sont remis tels quels dans `messages`. Ne pas les filtrer ni les modifier.
- **Bandeau de l'artefact** : une seule ligne (38 px, 44 au téléphone), jamais de retour à la ligne ni de second bandeau au-dessus du contenu. Une action de plus va dans le menu « … » (`#art-menu`).
- **Applications pilotées** : commandes en arrière-plan d'abord, souris en dernier recours (`CONSIGNES_API` passe avant `CONSIGNES`). Pas de capture automatique après `api_executer` : c'est le poste de dépense principal.
- **Clavier et souris simulés** (`appframe.js`) : `clavier(d)` rend l'application active avant toute frappe (sinon la première touche se perd) et la souris arrive au point avant d'appuyer. `hideCursor` rend le clavier au champ de saisie à la fin. Ne pas retirer.
- **Enregistrement** : les fichiers des applications sans pont (Photoshop, Figma, InDesign, Illustrator) sont récupérés au moment du téléchargement (`pont.garder`) et gardés sous la réponse. Ne jamais annoncer un fichier enregistré sans cette confirmation.
- **Mes fichiers** (31/12/2026, demande du responsable) : tout document créé est fait au nom de la personne et rangé dans son espace (`rangerFichiers`). `conv.mes` retient quel fichier mettre à jour. Le serveur ne laisse jamais ChatGDB écraser une version modifiée par la personne. Mode d'emploi : `docs/mes-fichiers.md` du dépôt intranet.
- **Crédits** : une tâche commencée va au bout ; ensuite un nouveau message est refusé et le texte tapé est gardé (`sansCredit`).
- **Cache** : ne pas modifier les anciens messages à chaque étape (images retirées par lots), sinon tout est refacturé.
- **Signalement** : jamais envoyé sans l'accord de la personne dans la page.

## Avant de publier
- Changer le `?v=` du fichier modifié dans `index.html`, sinon les navigateurs gardent l'ancien.
- `node --check chatgdb.js`, puis ouvrir la page et vérifier le bouton du modèle, une question, et la console.
- Pousser sur `main` publie seul (Cloudflare Workers Builds et site GitHub Pages). Contrôler ensuite la page en ligne.

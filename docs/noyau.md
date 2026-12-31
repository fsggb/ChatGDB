# Noyau commun de ChatGDB
Un seul ChatGDB pour toute la fédération : ce qui est vrai partout est écrit **une seule fois**, dans `noyau.json`, à la racine de ce dépôt.

- `commun` : identité, source, style, prudence, sincérité, données, vérification des résultats visuels. Chaque texte est ajouté tel quel au début des consignes données à Claude.
- `lieux` : une phrase par endroit où ChatGDB apparaît (intranet, boutique, aide).
- `version` : la version **visible** (« ChatGDB 1 »). On ne la change que pour une vraie nouvelle génération, au rythme de Claude ou de ChatGPT, donc rarement.
- `sous_version` : suivi interne, jamais affiché.

## Qui le lit
| Endroit | Fichier | Ce qui reste propre à l'endroit |
|---|---|---|
| Intranet et volet des applications | `cloudflare/src/chatgdb-config.js` (dépôt intranet), par la liaison `CHATGDB`, gardé 10 min | outils, documents, applications (`chatgdb-prompt.js`) |

La base de connaissances est elle aussi unique : `connaissances/`.

## À ne pas défaire
- Ne pas recopier un texte du noyau ailleurs : corriger `noyau.json`.
- Résultat visuel : `verification.js` montre d'abord le résultat à la personne, puis en fait une image et la donne à ChatGDB, qui la compare à la demande et corrige (deux contrôles au plus). La page contrôlée tourne dans un cadre isolé, sans réseau.
- Photos d'internet dans les artefacts : `images-web.js` (un seul endroit, pour l'aperçu et pour le contrôle). Le cadre ne reçoit jamais `https:` dans sa politique de sécurité : un script de page pourrait sinon envoyer des informations dans une adresse d'image. C'est ChatGDB qui télécharge, depuis une liste de sites sûrs ou après un clic de la personne.
- Étapes (demande du responsable, 31/12/2026) : `etapes.js`. Elles s'affichent **à leur place, au fil de la réponse** (`at` = position dans le texte), jamais en liste au début. Les étapes voisines forment **une seule ligne de résumé, toujours repliée d'elle-même** (« Cherché 2 fois sur le web, lu 3 fiches, modifié 1 fichier +14 −9 »), avec le détail et des vignettes au clic ; modèle : ce que fait Claude. Les phrases d'annonce (« Je cherche… », `etapeDite`) sont affichées entre les lignes mais ne font pas partie de la réponse copiée. Le contenu des documents de l'intranet n'est jamais recopié dans le détail. Vignettes : IndexedDB, sur l'appareil, effacées avec la conversation.
- Pendant une étape : une petite constellation (`constellation`), à côté de l'étape en cours ; ses étoiles s'allument tour à tour, puis son nom et ce que ChatGDB est en train de faire (« Orion en recherche sur le web… » ; table `ENCOURS` de `etapes.js`), comme le texte d'attente de Claude. Six constellations connues, une par réponse. Elle ne remplace pas la grande attente du départ.
- Versions : `release.yml` publie une version GitHub seulement quand `version` change dans `noyau.json` (section du même numéro dans `CHANGELOG.md`). Une retouche ne change que `sous_version`.
- Logo (choix du responsable, 30/12/2026) : `assets/ChatGDB.svg|png` à partir de 60 px ; `assets/ChatGDB-petit.svg|png` (mêmes formes, traits dorés renforcés) en dessous. Croix et fleur gardent le dessin d'origine.
- Fond sombre : `ChatGDB-sombre` et `ChatGDB-petit-sombre` (croix blanche, même fleur). Règle : la croix marine jamais sur un fond marine ou noir.
- Attente (validée par le responsable le 30/12/2026) : `attente.js`, élément `<gdb-attente>`. **Un seul dessin** pour ChatGDB, le volet, l'aide de l'intranet et la boutique ; ne pas remettre d'étincelles, de points ni d'étoile à sa place (la petite constellation des étapes est autre chose).
  Règles : aucune croix sur la Lune ; bord estompé (thème clair : il se resserre quand la scène est noire ; thème sombre : l'inverse) ; logo normal ou renforcé selon la taille.
  La boutique garde une copie : `node developpement/outils/copier-attente.mjs` dans son dépôt, puis publication.
- Thème (demande du responsable, 31/12/2026) : un seul thème sombre partout, celui du Carnet de chants. Palette et règles : `docs/charte-graphique.md` du dépôt de l'intranet. Réglage commun : `localStorage` `fsggb.theme` = `light`, `dark` ou `auto`.

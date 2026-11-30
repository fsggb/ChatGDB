# Demandes pour ScoutHub (dépôt ScoutHub, non modifié par cette refonte)

ChatGDB est maintenant une vraie page du portail : `/ChatGDB/` pose elle-même l'en-tête, le fil d'Ariane, le menu latéral (ordinateur) et la
barre d'onglets (téléphone) avec `config.js`, `common.js` (`Hub.renderBar`, `Hub.renderTabs("chatgdb", user)`) et `hub.css`. Tout fonctionne
**sans** modification de ScoutHub (voir `portail.js` et `portail.css`). Les points ci-dessous finissent le travail ou suppriment des rustines.

## 1. À faire pour que le portail envoie vers la nouvelle page (le plus important)

- `common.js`, `Hub.tabs` : l'onglet ChatGDB pointe vers `chatgdb.html` (l'ancienne page à cadre). Remplacer
  `t.push(["chatgdb", "ChatGDB", "chatgdb.html"])` par `t.push(["chatgdb", "ChatGDB", "/ChatGDB/"])`.
  Tant que ce n'est pas fait, les onglets des **autres** pages du portail mènent encore à l'ancienne page (qui fonctionne toujours : ChatGDB
  garde le mode `?integre=1`, sans en-tête ni décor). Depuis la nouvelle page, l'onglet ChatGDB est déjà redirigé vers elle-même.
- `chatgdb.html` : le remplacer par une simple redirection vers `/ChatGDB/` (ancien lien, favoris), par exemple
  `<script>location.replace("/ChatGDB/" + location.search)</script>`, puis supprimer `cadre-chatgdb` de la feuille de style.
- `compte.html` / `compte.js` : l'onglet « ChatGDB » de Mon compte affiche les réglages dans un cadre (`/ChatGDB/?integre=1&reglages=1`).
  Il est devenu redondant (le menu du compte de ChatGDB ouvre ces réglages directement). On peut le retirer, ou le remplacer par un lien
  « Ouvrir les réglages de ChatGDB » vers `/ChatGDB/`. Le mode `?reglages=1` est conservé tant que l'onglet existe.

## 2. Bouton flottant du panneau latéral sur téléphone (cause du « on ne peut pas ouvrir le panneau »)

- `hub.css`, dans `@media (max-width:820px)` : `.pc-bouton{display:none!important}` masque le bouton sur téléphone ET sur toute fenêtre étroite
  (aussi sur ordinateur avec un fort zoom du navigateur). `panneau.js` le masquait aussi sous 820 px (retiré dans cette refonte).
  Si on veut le bouton sur téléphone : supprimer cette règle. `panneau.js` pose alors le bouton au-dessus de la barre d'onglets (il ne la
  masque plus) et ouvre le volet sur tout l'écran. Sinon, ne rien faire : sur téléphone, l'onglet ChatGDB ouvre la page native.

## 3. Style : séparer l'apparence de l'en-tête du reste de `hub.css`

ChatGDB charge `/ScoutHub/hub.css` (pas `styles.css`). `hub.css` mélange le style de l'en-tête/rail/onglets/fenêtres flottantes avec des
règles de page entière qui touchent n'importe quelle page. Collisions neutralisées côté ChatGDB (`portail.css`), à régler à la source :

- `body{display:flex;flex-direction:column}`, `main{flex:1}`, `body:has(.rail) main{padding-left}` : ChatGDB n'utilise pas `<main>` pour cette raison.
- `.dlg-actions{position:sticky;bottom:-26px;background:#fff;padding:12px 0}` (sans portée) : fond blanc sur les fenêtres en thème sombre.
- `dialog{max-height;overflow:auto}`, `dialog select{…}` : visent aussi les fenêtres de ChatGDB.
- `.stat`, `.stats`, `.users`, `.table-wrap`, `.caps`, `.status.error`, `.chk`… : noms génériques, également utilisés par ChatGDB.
- `@media(max-width:640px){.users thead{display:none}…}` : transforme le tableau d'utilisation de ChatGDB en cartes sans libellés.
- `.topbar` n'a de fond et d'ombre que dans `styles.css` : sans lui, l'en-tête est transparent ; ChatGDB redéfinit ces 3 lignes.
- Variables absentes si seul `hub.css` est chargé : `--navy-soft`, `--gold-dark`, `--gold-text`, `--text-secondary` (définies dans `styles.css`).

Proposition : extraire un `chrome.css` (en-tête `.topbar`, `.fil`, `.rail`, `.bottom-tabs`, `.tiroir`, `.tb-pop`, `.rs-liste`, `#sim-bandeau`,
ses variables, rien d'autre) que les pages de contenu et ChatGDB chargent toutes les deux. ChatGDB pourrait alors supprimer `portail.css`.

## 4. `common.js` : adresses relatives dans l'en-tête, le menu latéral et les menus flottants

`Hub.renderBar`, `renderTabs`, `navItems`, `ouvrirTiroir`, `renderRail`, `menuCompte`, `menuApplications`, `rechercheGlobale` et le `location.href`
de la recherche construisent `compte.html`, `outils.html`, `assets/fsggb.png`, etc. **sans** les faire partir de `ROOT`. Cela ne marche que
pour une page à la racine du portail. ChatGDB (dossier `/ChatGDB/`) les corrige au vol avec un `MutationObserver` (`portail.js`).
Si ces adresses passent par `ROOT.href + …` (comme déjà `filParDefaut` et `toLogin`), l'observateur peut être supprimé et toute application
dans un sous-dossier pourra poser le même habillage.

## 5. Petits points

- `Hub.here()` renvoie `"index.html"` sur `/ChatGDB/` (chemin se terminant par `/`) : `Hub.call` ne redirige donc pas vers la connexion sur
  « Session expirée » (ChatGDB le fait lui-même avec `Hub.toLogin()`). À corriger si d'autres applications en sous-dossier reprennent l'habillage.
- Worker `intranet` : `avecVignette` ajoute la pastille « Retour à ScoutHub » aux pages de ChatGDB ; elle est inutile maintenant (le portail
  est à l'écran) et risquait de se superposer au bas du menu latéral ou à la barre d’onglets. ChatGDB la masque en CSS ; on peut aussi ne pas l'ajouter pour `ChatGDB/`,
  comme pour `ScoutMap/`.
- Après la correction du point 1 : vérifier `node scripts/verifier-routes.mjs` (aucune nouvelle route n'est appelée par ChatGDB).

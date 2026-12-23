---
id: app-intranet-developpeurs
titre: Relier un outil à l'intranet (développeurs) - connexion unifiée, ajout d'une application
theme: Applications
type: application
sources:
  - titre: Connexion unifiée de la fédération
    url: https://github.com/fsggb/intranet/blob/main/docs/connexion-unifiee.md
  - titre: Intranet - cahier des charges et architecture
    url: https://github.com/fsggb/intranet/blob/main/docs/architecture-cible.md
mots_cles: développeur, connexion unifiée, SSO, sso.js, API, intégrer, ajouter une application, script, Apps Script, jeton, PKCE, GitHub, Cloudflare, SQLite, architecture, feuille Google, scouthub-client.js
liens: app-scouthub, app-intranet-securite, app-chatgdb, applications-panorama
resume: Pour les développeurs de la fédération - comment reconnaître la personne connectée dans un outil avec une seule balise (sso.js), accéder à ses données Google avec son accord, faire apparaître l'outil dans l'intranet, et les règles d'architecture à respecter.
---

## Reconnaître la personne connectée
Une balise suffit, sur n'importe quel site https, sans rien déclarer à l'avance :
```html
<script src="https://intranet.fsggb.workers.dev/sso.js" data-scopes="profil" data-app="Mon outil"></script>
<script>ScoutHubSSO.ready.then(user => { if (user) console.log(user.email, user.role); });</script>
```
`user` contient email, name, picture, role, fsggb (faux pour un compte hors fédération), groupe_id et unite_id, ou vaut `null`. Au premier passage, la personne autorise le site ; elle peut retirer cet accès dans Mon compte › Sites connectés.

## Fonctions de ScoutHubSSO
- `ScoutHubSSO.login()` et `ScoutHubSSO.logout()`.
- `ScoutHubSSO.aRole("chef_unite")` : vrai si le profil est au moins celui-là. Du plus bas au plus haut : adherent, parent, chef_unite, chef_groupe, equipe_nationale, admin.
- `ScoutHubSSO.google(["drive.file"])` et `ScoutHubSSO.fetchGoogle(url, { scopes: ["sheets"] })` : Drive, Sheets, Docs, Agenda, Gmail, avec l'accord de la personne donné à Google.

## Vérifier côté serveur
Ne jamais se fier au rôle lu dans la page pour protéger une donnée. Le serveur de l'outil envoie le jeton reçu à `POST https://auth.fsggb.workers.dev/auth/app/moi` avec `{"jeton": "…"}` et reçoit l'identité vérifiée. Ce jeton ne donne accès à aucune donnée de l'intranet, en particulier pas aux inscriptions.

## Faire apparaître un outil dans l'intranet
Les tuiles viennent de l'onglet **Outils** du classeur Google de l'intranet : nom, description, image, lien, visibilité, section, ordre. L'administrateur ajoute une ligne ; rien n'est à programmer. L'outil reste publié depuis son propre dépôt.

## Règles d'architecture
- Le moins de services externes possible : GitHub pour le code et les fichiers publics, Cloudflare pour les services et les données de personnes, Google pour la connexion et le classeur.
- Un outil est un site statique ; ce qui est secret passe par un service.
- Aucune donnée de personne ni aucun secret dans GitHub.
- La base de connaissances de l'Aide et de ChatGDB est un fichier SQLite construit par GitHub à partir de fiches en Markdown (dépôt ChatGDB, dossier connaissances/src).

## Ancien script scouthub-client.js
Il dit encore si quelqu'un est connecté (`ScoutHub.connecte()`, `ScoutHub.utilisateur()`), mais l'ancien serveur a été arrêté : ses fonctions `ScoutHub.api` et `ScoutHub.donnees` ne doivent plus être utilisées. Pour un nouvel outil : sso.js.

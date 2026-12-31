---
id: app-chatgdb
titre: ChatGDB, l'assistant IA de la fédération
theme: Applications
type: application
sources:
  - titre: ChatGDB - README.md
    url: https://github.com/fsggb/ChatGDB/blob/main/README.md
  - titre: Intranet - docs/projet-chatgdb.md (sections 6 à 10)
    url: https://github.com/fsggb/intranet/blob/main/docs/projet-chatgdb.md
  - titre: ChatGDB - chatgdb.js (paramètres d'adresse)
    url: https://github.com/fsggb/ChatGDB/blob/main/chatgdb.js
mots_cles: ChatGDB, chat, assistant, IA, intelligence artificielle, Claude, conversation, historique, crédits, crédits épuisés, limite atteinte, recherche web, artefact, pièce jointe, dictée, micro, Haiku, Sonnet, chat GDB
liens: app-scouthub, app-intranet-aide, app-intranet-securite, applications-panorama, app-scoutmap, suite-craft-mcp
resume: ChatGDB est l'assistant conversationnel de la FSGGB, réservé aux membres connectés. La fiche explique comment poser une question, joindre des fichiers, utiliser la recherche web, les artefacts, la dictée et les préférences, comment fonctionnent les crédits, et comment ChatGDB peut ouvrir et piloter une application de l'intranet.
---

## À quoi sert ChatGDB
ChatGDB est l'assistant IA de la fédération. On lui pose des questions en français : pédagogie scoute, technique (froissartage, nœuds, cuisine, feu, topographie), documents de la fédération, applications de l'intranet, rédaction. Il s'appuie sur la base de connaissances de la fédération, la même que celle du service informatique, puis sur le site fsggb.fr et le web.

Il peut se tromper : pour la sécurité des jeunes, la santé ou le droit, se référer au responsable de groupe et aux documents officiels.

## Ouvrir ChatGDB
- Accueil de l'intranet, tuile ChatGDB, ou https://fsggb.github.io/ChatGDB/ (même connexion).
- Il est **réservé aux membres de la fédération** connectés. « ChatGDB est réservé aux membres de la fédération » : l'adresse utilisée n'est pas reconnue ; se connecter avec l'adresse @fsggb.fr ou celle connue de la fédération.
- Il est aussi présent en panneau latéral sur certaines pages de l'intranet.

## ChatGDB ou l'Aide ?
ChatGDB répond aux questions de fond et prépare des documents. Un outil en panne, un accès manquant : page **Aide** de l'intranet, où répond le service informatique.

## Interface
Calquée sur Claude, avec une conversation façon messagerie : **vos messages à droite**, ceux de ChatGDB **à gauche**, chacun dans sa bulle, avec l'heure et, sous chaque réponse, sa **durée** (« Réponse en 6,4 s »). Les réponses s'affichent **au fil de l'eau**, mot à mot, avec un compteur de secondes pendant que ChatGDB travaille.

Pendant qu'il travaille, ChatGDB montre **ses étapes au fur et à mesure**, entre les passages de texte : recherches web, fiches lues, calculs, images regardées, contrôle du résultat. Un clic sur la ligne la déplie (liens trouvés, code du calcul, images) ; un clic sur une vignette l'agrandit. Les étapes voisines tiennent sur une seule ligne de résumé (« Cherché 2 fois sur le web, lu 3 fiches »). Tant qu'une étape est en cours, une petite constellation s'allume étoile par étoile : Grande Ourse, Petite Ourse, Cassiopée, Orion, Cygne ou Lion. À côté, ChatGDB écrit son nom et ce qu'il fait : en réflexion, en recherche, en train de créer un fichier. Le thème (clair, sombre ou automatique) se règle dans ChatGDB et vaut pour toutes les applications de la fédération.
- **Barre latérale** : Nouvelle conversation, Rechercher, Artefacts, Toutes les conversations, conversations récentes (épinglage, export). Les conversations sont gardées sur l'appareil.
- **Zone de saisie** : texte, bouton trombone (pièces jointes), micro (dictée), bouton « Recherche web », choix du modèle, du niveau de réflexion et de la recherche.
- **Volet d'artefact** à droite : documents, pages web interactives, schémas SVG, tableaux, code, avec versions, copie, téléchargement, plein écran, et un onglet **Modifier** (voir plus bas).
- **Paramètres** par onglets (préférences, utilisation et crédits).
- Pendant l'usage d'outils, les étapes de raisonnement sont visibles.

## Pas à pas
### Poser une question
1. Ouvrir ChatGDB, cliquer « Nouvelle conversation ».
2. Taper la question (ou dicter avec le micro : on parle, on reclique, le texte arrive dans la zone de saisie).
3. Envoyer. Les sources web éventuelles sont citées [1], [2]…

### Joindre un document ou une photo
Images collées, déposées ou jointes (réduites à 1568 px dans le navigateur), PDF (jusqu'à environ 9 Mo), fichiers texte. ChatGDB les lit et en tient compte.

### Interroger un document de la fédération
Poser la question directement : ChatGDB cherche dans la base de connaissances et cite le document. Pour un document qu'il ne connaît pas, le joindre à la question (PDF ou photo).

### Obtenir un calcul ou un code exact
Pour chiffrer un message, compter, convertir ou calculer une durée, ChatGDB écrit un petit programme et l'exécute dans un espace isolé de l'appareil, sans accès à vos données ni à Internet. Le résultat est donc calculé, pas deviné.

### Modifier un artefact
1. Ouvrir l'artefact (document, page, tableau, image vectorielle, script) dans le volet de droite.
2. Onglet **Modifier** : le contenu en haut (à gauche en plein écran), l'aperçu en dessous, mis à jour pendant la frappe.
3. Pour une page web, **Modifier dans l'aperçu** permet de cliquer dans la page et d'en changer les textes directement ; le code suit.
4. **Enregistrer** (ou Ctrl+S) crée une nouvelle version, marquée « modifiée » dans la liste des versions. ChatGDB la voit à la question suivante et repart d'elle.

### Revenir à une version précédente
Choisir la version dans la liste en haut du volet, puis **Reprendre cette version** : elle redevient la dernière et ChatGDB repart d'elle. Rien n'est effacé.

### Photos d'internet dans une page
Une page créée par ChatGDB peut afficher des photos d'internet, y compris sur des objets en 3D. Celles de Wikimedia Commons, de la NASA et des autres grandes bibliothèques publiques apparaissent seules. Pour un autre site, une barre propose **Afficher ces images** : rien n'est demandé à ce site avant ce clic. Une image introuvable est signalée dans la même barre.

### Signaler un problème à l'administrateur
Demander à ChatGDB : « signale ce problème à l'administrateur ». Le service informatique le reçoit dans l'Aide et par e-mail, et répond dans la page **Aide** (5 signalements par jour au plus).

### Autonomie, initiative et priorité de l'administrateur
- Quand on lui confie une tâche dans une application, ChatGDB la mène **jusqu'au bout seul**, en enchaînant plusieurs actions dans la même réponse : il prend les décisions, invente le contenu manquant quand on lui laisse la liberté, corrige ses erreurs et ne pose une question que si une information indispensable manque. S'il conclut quand même par une question ou une promesse (« veux-tu que je continue ? », « je vais… ») alors qu'il travaille dans une application, il est **relancé automatiquement** (au plus deux relances sans effet).
- **Priorité de l'administrateur :** pour un compte administrateur, ses demandes l'emportent sur les consignes générales (style, prudence, longueur, nombre d'étapes, autonomie). Seules limites : ce qui serait illégal ou dangereux pour des personnes, et les restrictions techniques des outils. Dans les applications, l'administrateur peut aussi lui faire supprimer ou effacer des éléments ; le paiement, la commande et la déconnexion restent refusés à tout le monde.
- **Mémoire de ses gestes :** à la fin de chacun de ses messages, le système lui renvoie un journal des actions réellement exécutées, pour qu'il sache où il en est d'une réponse à l'autre.
- Il peut agrandir l'application en plein écran (action « agrandir ») quand la fenêtre est étroite.

### Sélectionner, placer le curseur, valider (toutes les applications)
- **Règle essentielle :** pour appliquer un style, une police, une taille, une couleur, du gras ou un alignement à un texte ou à des cellules, ChatGDB les **sélectionne d'abord**, vérifie sur la capture que la zone surlignée est la bonne, puis applique.
- **Sélectionner :** double-clic sur un mot, triple-clic sur une ligne ou un paragraphe, clic puis clic avec Maj pour une plage, glisser, ou au clavier (Maj+flèches, Ctrl+Maj+flèche pour un mot, Maj+Début / Maj+Fin, Ctrl+A).
- **Placer le curseur précisément :** clic à l'endroit voulu, ou Ctrl+Début, Ctrl+Fin, Début, Fin, flèches (répétables). Pour viser un caractère, ChatGDB prend une **capture agrandie** de la zone, avec des repères tous les 10 à 20 px, puis contrôle où est le curseur.
- **Entrée :** la touche Entrée crée un nouveau paragraphe (Word, PowerPoint) ou valide la cellule (Excel) ; Tab passe à la cellule suivante ; Retour arrière et Suppr effacent ; Ctrl+Z annule. Essais réussis : Word (lignes, sélection, gras, italique, souligné), PowerPoint (titre, sous-titre sur trois lignes, tout sélectionner puis gras), Excel (tableau, sélection de cellules, gras, couleur de fond).

### Faire ouvrir et préparer une application
ChatGDB peut proposer des **liens d'action** (boutons) qui ouvrent une application déjà préparée, par exemple une carte ScoutMap avec un itinéraire. Il peut aussi ouvrir une application de l'intranet dans le volet d'artefact et l'utiliser comme une personne, avec une **souris visible** à l'écran : ouvrir avec des paramètres d'adresse, **chercher** un élément d'interface par son texte (« onglet Insertion », « bouton Enregistrer ») pour obtenir sa position, cliquer (clic droit, double-clic), glisser, taper au clavier lettre par lettre, envoyer des raccourcis (Échap, Entrée, Ctrl+Z…), lire l'écran en texte et prendre des captures avec des repères tous les 100 px. Les applications dessinées dans un canvas (Excel/GridCraft, CAO, 3D) sont vues réellement : ChatGDB y clique par coordonnées et y tape du texte (essai : cellules d'Excel remplies, onglet Insertion ouvert). En secours, le bouton « Laisser ChatGDB voir l'application » partage l'onglet. À la fin, un artefact de type « application » permet de reprendre la main (il rouvre l'application avec ses paramètres ; l'état saisi à la main n'est pas conservé).
Garde-fous : applications du même site seulement (pas la boutique), jamais de suppression, d'envoi, de paiement, de déconnexion ni de mot de passe, liens externes non suivis. Il n'y a ni nombre maximal d'étapes ni longueur maximale de réponse : ChatGDB continue jusqu'à avoir fini (ou jusqu'à ce que vous l'arrêtiez), et la seule limite est celle de vos crédits.

## Préférences
- **Modèle** : Haiku (rapide, économe) ou Sonnet (plus fin, environ 10 à 20 fois plus de crédits). Aucun modèle plus gros n'est autorisé.
- **Niveau de réflexion** : faible, moyenne, élevée.
- **Recherche web** : standard (quelques recherches, pages lues) ou approfondie (nombreuses recherches, pages lues en entier, recoupement des sources ; coûte beaucoup plus).
- Style des réponses, instructions personnalisées, thème clair ou sombre.

## Crédits
- Une question courte coûte très peu avec Haiku, environ 20 fois plus avec Sonnet ; chaque recherche sur le web coûte environ 10 crédits.
- Deux limites : une par période de **5 heures**, une par **semaine**. Les valeurs et ce qu'il reste s'affichent dans ChatGDB (Paramètres › Utilisation et crédits) et dans Mon compte › ChatGDB.
- Un administrateur n'a pas de limite.

### « Limite atteinte » : que faire
Attendre le délai indiqué. Pour économiser : rester sur Haiku, réflexion faible, recherche web coupée quand elle est inutile, une nouvelle conversation par sujet (une longue conversation coûte plus à chaque question).

## Mes conversations
Elles sont gardées **sur l'appareil seulement**, dans ce navigateur. On ne les retrouve donc pas sur un autre appareil, ni après avoir effacé les données du navigateur. Exporter celles qui comptent. Sur un ordinateur partagé, les supprimer avant de partir.

## Ce qu'il ne faut pas lui donner
Pas de liste d'enfants, de fiche sanitaire, de document d'identité ni de code. ChatGDB ne peut ni lire ni ouvrir les pages Inscriptions, Administration, Mon compte, Aide et Partage.

## Liens d'action
- `https://fsggb.github.io/ChatGDB/?q=<texte encodé>` : ouvre ChatGDB avec la question préremplie.

## Limites
- Les applications d'un autre site (boutique) ne peuvent pas être pilotées.
- ChatGDB ne génère pas de photos ; il dessine (SVG, 3D) et utilise des photos trouvées sur internet.
- La dictée intégrée des navigateurs ne fonctionne pas partout (pas dans Brave) ; ChatGDB enregistre et fait transcrire côté serveur.
- L'IA ne modifie jamais rien sans carte de confirmation.

## Questions auxquelles la fiche répond
- Comment accéder à ChatGDB ? Faut-il un compte ?
- Comment joindre une photo ou un PDF à ma question ?
- Pourquoi ma question est-elle refusée ? Combien me reste-t-il de crédits ?
- Quelle différence entre Haiku et Sonnet, recherche standard et approfondie ?
- Comment ChatGDB peut-il ouvrir une application pour moi ?
- Qu'est-ce qu'un artefact ?

## Dicter un message (micro)
Le bouton micro est **hybride** : les mots apparaissent tout de suite pendant que vous parlez (dictée du navigateur, comme d'habitude), puis, à chaque pause, l'IA (Whisper, sur le serveur de la fédération) **remplace** la phrase par une version plus juste (noms propres, accords, ponctuation). L'API de Claude ne transcrit pas la parole : c'est Whisper qui le fait. Dans un navigateur sans dictée intégrée (Firefox, Brave), un aperçu par l'IA se met à jour pendant la phrase. Si l'IA est indisponible, le texte du navigateur est conservé. Rien n'est envoyé à l'IA tant que personne ne parle. Limite : 20 minutes de correction par personne et par jour. « Terminer » arrête l'écoute ; si vous modifiez le champ à la main pendant la dictée, la dictée continue à partir du curseur.

## Documents créés dans une application
Quand ChatGDB crée ou modifie un document dans Word, Excel, PowerPoint, Acrobat ou CADCraft, le document est fait au nom de la personne, rangé dans « Mes fichiers » de l'intranet et gardé dans la conversation ; une carte avec les boutons « Ouvrir » (rouvre l'application avec le document) et « Télécharger » apparaît sous sa réponse, même si le volet a été fermé. Les exports (PDF) ajoutent une carte « Télécharger ».


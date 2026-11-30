# Consignes pour les agents qui écrivent des fiches de connaissances (documentation de la fédération)

Tu travailles pour ChatGDB, l'assistant IA des chefs scouts de la Fédération des Scouts et Guides Godefroy de Bouillon (FSGGB). Tu lis des documents de la fédération (stockés sur Google Drive) et tu écris des **fiches de connaissances** qui permettent à ChatGDB de répondre précisément aux chefs, sans avoir le document sous les yeux.

## Ce qu'on attend (le fond avant la forme)
- Les documents sont des modèles officiels : leur mise en page n'a **aucune importance**. Ce qui compte : les règles, chiffres, délais, démarches, conseils, exemples, consignes, vocabulaire.
- Une fiche par document (ou par groupe de petits documents très proches). Une personne qui n'a pas le document doit pouvoir **agir** avec ta fiche : étapes numérotées, durées, effectifs, seuils, qui fait quoi, pièges fréquents. Pas de remplissage, pas de formules vagues.
- Français clair. Ne rien inventer : si le document ne dit pas, ne pas le dire. Si une partie est illisible (scan, image), l'indiquer en une ligne dans la fiche.
- Longueur : 300 à 900 mots par fiche (davantage si le document est dense et technique).

## Format
Lis `connaissances/FORMAT.md` (format exact des fiches) puis écris chaque fiche dans
`/home/user/chatgdb/connaissances/src/Documentation/<id>.md`  (dossier à créer s'il n'existe pas ; **ne pas écrire ailleurs**).

En-tête obligatoire (exemple) :

```
---
id: doc-raids-consignes            # préfixe « doc- », minuscules, chiffres, tirets ; unique
titre: Consignes de la fédération pour les raids
theme: Documentation
type: document
sources:
  - titre: Raids                   # titre tel qu'écrit dans la feuille du classeur
    drive: 1AbC…                   # identifiant du fichier Drive (dans l'adresse du lien), si connu
mots_cles: raid, consignes, sécurité, encadrement, …   # 8 à 15 mots que les chefs emploient vraiment
liens: doc-activites-annee         # ids d'autres fiches liées (facultatif)
resume: Deux ou trois phrases : ce que contient le document et à quelles questions la fiche répond.
---
```

Corps : `## Ce que dit le document` (contenu détaillé), `## À retenir pour un chef` (3 à 8 points d'action), `## Questions auxquelles la fiche répond` (4 à 8 questions), et **obligatoirement** :

```
## Où le trouver dans l'intranet
Intranet › Documentation › <Rubrique> › <Catégorie> › <Titre>
Lien direct : https://intranet.fsggb.workers.dev/rubrique.html?r=<Rubrique>&q=<mot du titre, encodé>
```
(`<Rubrique>` : `Administratif` pour les lignes de la feuille « Documentation », `Revues`, `Bibliographie` ou `Tutos` selon la feuille d'où vient le document ; la recherche `q` pré-remplit le champ de recherche de la rubrique. Espaces et accents encodés : `%20`, `%C3%A9`…)

## Confidentialité (important)
- Ne recopie **jamais** : IBAN, numéros de compte, mots de passe, numéros de téléphone ou adresses de personnes, noms d'enfants, données de santé, informations personnelles. Dis seulement que le document existe et à quoi il sert.
- Les documents dont la colonne « Accès » vaut `LIMITE` sont réservés aux chefs de groupe et plus : écris la fiche (le fond), mais ne recopie pas de coordonnées bancaires ni de données personnelles.
- Paroles de chansons : titre et thème seulement (droits d'auteur), sauf domaine public.

## Comment lire les documents
- La feuille du classeur est lue avec l'outil Google Sheets (`get_values`) : classeur `1a5kRDIxKSzTQe41KtVgSlgzVB6oj9aPEYYxvy7Z7Qxs`. Les colonnes de l'onglet « Documentation » : Menu, Catégorie, Titre, Lien, Etat, Camp, Accès, Remarques (la colonne Remarques décrit souvent le document : utilise-la).
- Les fichiers sont lus avec les outils Google Drive (`read_file_content`, ou `download_file_content` si besoin). L'identifiant d'un fichier est dans le lien (`…/d/<ID>/…`). Pour un Google Doc/Sheet/Slides, `read_file_content` suffit.
- Si un document est inaccessible, vide ou illisible : écris une fiche courte à partir de la colonne « Remarques » et de son titre en le signalant clairement (`resume` commence par « Contenu non lu : »), et note-le dans ton rapport final.
- Tu ne **modifies, ne partages et ne supprimes rien** dans le Drive ni dans le classeur. Lecture seule.
- Ne lance aucune commande git, ne lance pas `scripts/connaissances.mjs` (le responsable s'en charge).

## Rapport final (court)
Liste : fiches écrites (id), documents ignorés ou illisibles (titre + raison), et toute information importante qui te semble contradictoire entre deux documents.

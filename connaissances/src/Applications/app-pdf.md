---
id: app-pdf
titre: PDFCraft, lire et organiser des PDF (tuile Acrobat)
theme: Applications
type: application
sources:
  - titre: PdfCraft - README.md
    url: https://github.com/storytold/pdfcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: PDFCraft, PdfCraft, Acrobat, PDF, fusionner, combiner, scinder, extraire des pages, pivoter, formulaire, signature, mot de passe, OCR, commentaires, caviardage, .pdf, lecteur PDF, scan, numériser, signer, imprimer, A4, compresser, réunir des PDF
liens: app-word, app-scoutbibliotheque, applications-panorama
resume: PDFCraft est l'application libre de lecture et d'édition de PDF présentée dans l'intranet sous la tuile Acrobat. La fiche explique comment lire et chercher dans un PDF, organiser les pages, combiner plusieurs PDF, scinder ou extraire des pages, remplir un formulaire, ouvrir un document protégé, reconnaître le texte d'un scan, et ses limites.
---

## À quoi sert PDFCraft
Lecteur et atelier PDF libre et gratuit (MIT/Apache, équipe ArtCraft / storytold), sans compte, sans télémétrie, les documents ne quittent pas l'appareil. Usages scouts : réunir les autorisations parentales scannées en un seul PDF, extraire quelques pages d'un document de la fédération, remplir un formulaire PDF (inscription, déclaration de camp), faire pivoter un scan, rendre un scan cherchable.

## Ouvrir PDFCraft
- Dans l'intranet : https://fsggb.github.io/intranet/PDF/ (tuile « Acrobat », rubrique Bureautique ; « Lecture et édition de PDF »). Ce n'est pas Adobe Acrobat.
- Sans compte ; les fichiers s'ouvrent depuis l'ordinateur et s'enregistrent sur l'ordinateur.
- Interface en français, avec quelques libellés restés en anglais. Version servie au 23/12/2026 : 0.23.2.

## Interface
Onglets de documents (un point signale un document modifié), panneau Outils, panneau latéral (signets, vignettes de pages), Inspecteur > Pages (taille des vignettes 50 à 150 %), catalogue **Tous les outils** et palette de commandes. Dispositions : continue, page unique, deux pages, rotation de la vue, plein écran, mode Lecture ; thèmes clair et sombre.

## Fonctions et pas à pas
### Lire et chercher
Recherche dans tout le document pendant la frappe, passage de résultat en résultat ; sélection et copie du texte dans le bon ordre de lecture. Signets (recherche dans les titres), vignettes, numérotation propre du document.
### Organiser les pages
1. Ouvrir **Organiser les pages** : toutes les pages s'affichent.
2. Sélectionner (clic, Ctrl/⌘-clic, Maj-clic) ; pivoter, supprimer, insérer des pages blanches ou des pages d'un autre fichier, déplacer.
3. Annuler si besoin (Ctrl/⌘+Z), puis enregistrer.
### Réunir plusieurs PDF (autorisations parentales)
**Combiner des fichiers** : choisir les PDF ; chacun devient un signet du document final ; liens, champs de formulaire, calques et pièces jointes sont conservés.
### Scinder ou extraire
**Extraire** copie les pages choisies dans un nouveau document ; **Scinder** coupe tous les *n* pages ou avant les pages choisies.
### Formulaires, commentaires, calques, pièces jointes
Champs avec leur valeur, surlignage des champs, cases, boutons radio, listes, signatures ; création de formulaires ; commentaires en fils de discussion ; calques activables ; pièces jointes à ouvrir ou enregistrer.
### Documents protégés
Ouverture avec mot de passe utilisateur ou propriétaire (RC4 40 bits à AES-256) ; les restrictions de l'auteur sont respectées ; les modifications restent chiffrées. Propriétés du document : titre, auteur, mots-clés (modifiables), polices, version, sécurité.
### Rendre un scan cherchable (OCR)
1. Tous les outils > **Numérisation et OCR > Dans ce fichier**.
2. Choisir les pages et la **langue du document** (réglée sur Anglais au départ).
3. Si besoin, cocher le redressement des pages ou le retrait des taches, puis « Reconnaître le texte ».
4. Relire avec « Corriger le texte reconnu ».
Le moteur est fourni avec l'application : rien n'est envoyé sur Internet.
### Autres
Caviardage et nettoyage, signatures numériques de base, tampons, compression, vérificateur d'accessibilité.

## Imprimer
Ctrl/⌘+P : nombre de pages par feuille, affiche, livret, puis la boîte d'impression du navigateur. Le papier est réglé sur Lettre US au départ : **choisir A4**.

## Fichiers et enregistrement
PDF en lecture et écriture. Les enregistrements ordinaires ajoutent les modifications sans toucher aux octets d'origine ; écriture atomique, sauvegarde automatique chaque minute et récupération après fermeture inattendue (version de bureau).

## Raccourcis
Ctrl/⌘+K : rechercher tout outil ou commande ; Ctrl/⌘+G : résultat suivant ; Ctrl/⌘+Z : annuler ; Ctrl/⌘+virgule : préférences (langue de l'interface, Auto suit le système).

## Limites
- Alpha (environ 55 % prêt pour l'usage courant).
- Pas de conversion d'un document Office en PDF ; export .docx qui perd la mise en page ; modification fiable du texte existant pas encore au point ; OCR limité à l'alphabet latin.
- Dans la version web : pas de « Rouvrir » ni « Afficher dans le dossier ».
- Pour produire un PDF depuis un texte, utiliser WordCraft (export PDF).

## Problèmes fréquents et solutions
- **L'impression sort décalée ou réduite.** Le papier proposé est le format Lettre américain : choisir A4 dans la boîte Imprimer.
- **Je ne peux pas sélectionner ni chercher le texte.** Le PDF est un scan : lancer Numérisation et OCR.
- **L'OCR se trompe sur les accents.** Vérifier la langue du document avant de lancer, puis corriger. Seul l'alphabet latin est reconnu.
- **L'OCR ignore une page.** L'option « Ignorer les pages qui contiennent déjà du texte » est cochée : la décocher si besoin.
- **Je veux corriger une phrase dans un PDF.** La modification du texte existant n'est pas encore fiable : reprendre le document d'origine (Word), puis refaire le PDF.
- **Je veux transformer un Word en PDF.** L'ouvrir dans la tuile Word et l'exporter en PDF.
- **Je ne trouve pas un outil.** Ctrl/⌘+K, puis taper son nom.
- **Le document demande un mot de passe.** Il faut celui donné par l'expéditeur ; l'application ne le contourne pas.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : tout est serré ; pour simplement lire, le lecteur du téléphone est plus commode.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment fusionner plusieurs PDF en un seul ?
- Comment extraire ou supprimer des pages, faire pivoter un scan ?
- Comment remplir un formulaire PDF ?
- Comment ouvrir un PDF protégé par mot de passe ?
- Comment rendre un PDF scanné cherchable ?
- Peut-on convertir un Word en PDF avec PDFCraft ?
- Comment imprimer un PDF en A4 ?
- Pourquoi ne puis-je pas copier le texte de mon scan ?

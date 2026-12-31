---
id: app-lightroom
titre: LightCraft, développement et tri de photos (tuile Lightroom)
theme: Applications
type: application
sources:
  - titre: LightCraft - README.md
    url: https://github.com/storytold/lightcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: LightCraft, Lightroom, photo, développement, RAW, tri, notation, album, recadrage, exposition, noir et blanc, préréglages, masques, export JPEG, photos du camp, .raw, .cr2, .nef, .jpg, retoucher des photos, photothèque, sauvegarde, photos disparues
liens: app-photoshop, app-premiere, applications-panorama
resume: LightCraft est la photothèque et l'atelier de développement photo libre présentés dans l'intranet sous la tuile Lightroom. La fiche explique comment trier et noter les photos du camp, les retoucher sans les abîmer (lumière, couleur, recadrage, masques, noir et blanc, préréglages), les exporter, les formats acceptés et les limites de la version web.
---

## À quoi sert LightCraft
Chambre noire numérique libre (MIT/Apache, équipe ArtCraft / storytold), au fonctionnement familier de Lightroom : bibliothèque de photos et développement **non destructif** (les originaux ne sont jamais modifiés). Usages scouts : trier des centaines de photos de camp, garder les meilleures, corriger la lumière et les couleurs, faire une série en noir et blanc, exporter pour le diaporama ou l'album souvenir.

## Ouvrir LightCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Lightroom/ (tuile « Lightroom », rubrique Création). Ce n'est pas Adobe Lightroom.
- Sans compte, sans cloud. Dans le navigateur, la bibliothèque est gardée dans le stockage du navigateur. Avec un compte de l'intranet, la photo retouchée se garde dans « Mes fichiers » par le bouton **Enregistrer** en haut ; sinon elle est téléchargée.
- Interface en français. Des photos de démonstration sont présentes au départ. Version servie au 23/12/2026 : 0.23.0.

## Fonctions principales
- **Bibliothèque** : Toutes les photos, Ajoutées récemment, Choix, Par date, albums dans des dossiers, albums dynamiques, piles, copies virtuelles, Supprimées récemment ; notes 0 à 5, drapeaux, libellés, barre de filtre, recherche (`rating:>3 flag:pick date:2026-04 keyword:montagne`), tri, grilles fluides même avec des milliers de photos ; vues Comparer et Ensemble ; vue Personnes.
- **Lumière** : exposition, contraste, hautes lumières, ombres, blancs, noirs.
- **Couleur** : balance des blancs (température, teinte, pipette), vibrance, saturation, mélangeur de couleurs 8 bandes, étalonnage 3 roues.
- **Effets** : texture, clarté, correction du voile, vignettage, grain ; courbe des tonalités.
- **Masques** : pinceau, dégradés linéaire et radial, plage de luminance ou de couleur, ciel, sujet, arrière-plan ; 17 réglages locaux.
- **Recadrage et redressement** (ratios 1:1, 4:5, 2:3, 16:9…), rotation, symétrie, transformations ; noir et blanc (touche V) avec mélange N&B.
- **Préréglages** : 41 fournis (Golden Hour, Faded Matte…) avec curseur d'intensité ; copier/coller/synchroniser les réglages sur une sélection.
- Retouche des taches, yeux rouges ; réduction du bruit, netteté ; fusion HDR et panorama ; impression en PDF ; diaporama.

## Pas à pas : trier et exporter les photos du camp
1. Fichier > Importer des photos… (Ctrl+Maj+I) et sélectionner toutes les photos (l'import d'un dossier entier est grisé dans le navigateur).
2. Les parcourir et noter (0 à 5 étoiles), marquer les choix (P) et les rejets (X).
3. Filtrer sur les choix ; corriger une photo (Lumière, Couleur), puis copier/synchroniser ses réglages sur les photos de la même série.
4. Recadrer, appliquer éventuellement un préréglage.
5. Choisir la ou les photos, puis cliquer sur **Enregistrer** en haut : elles vont dans « Mes fichiers » (JPEG, taille réelle). Pour choisir la taille, la qualité ou un filigrane : Fichier > Exporter… ; le champ « Dossier » doit être rempli, y écrire n'importe quel nom.

## Formats
- Ouvre : RAW (DNG, Canon CR2/CR3, Sony ARW, Nikon NEF, Fujifilm RAF, Panasonic RW2, Pentax PEF, Olympus ORF…), JPEG, PNG, TIFF, WebP, composites PSD, JPEG XL, GIF (première image), BMP.
- Exporte : JPEG, PNG, TIFF, PSD aplati, WebP, AVIF, JPEG XL, DNG, original ; XMP en lecture/écriture.

## Raccourcis
\ avant/après ; Y côte à côte ; Maj+Y vue partagée ; V noir et blanc ; P choix, X rejet, U sans drapeau ; chiffres 0 à 5 pour la note, 6 à 9 pour les couleurs.

## Limites
- Alpha (environ 65 % pour un usage occasionnel). Pas de vidéo, pas de module Livre ni Carte.
- Dans le navigateur : import d'un dossier entier et modèles d'IA à télécharger (masques Objet/Décrire, visages, débruitage IA) indisponibles.
- La bibliothèque web vit dans le navigateur : effacer les données du site la supprime, et le navigateur peut l'effacer s'il manque de place. Garder les originaux ailleurs.

## Sauvegarder ou changer d'ordinateur
La bibliothèque ne suit pas d'un appareil à l'autre. Fichier > **Sauvegarder la bibliothèque…** crée un fichier ; sur l'autre ordinateur, Fichier > **Restaurer la bibliothèque depuis une sauvegarde…**.

## Problèmes fréquents et solutions
- **Le bouton Exporter ne fait rien.** Le champ « Dossier », en bas de la fenêtre, est vide : y écrire un nom, ou utiliser le bouton Enregistrer en haut.
- **Je ne retrouve pas mes photos.** Elles sont liées à ce navigateur, sur cet appareil et à cette adresse de l'intranet : rouvrir au même endroit, sinon restaurer une sauvegarde.
- **L'application refuse de s'ouvrir deux fois.** Un seul onglet à la fois : fermer l'autre.
- **Des photos inconnues apparaissent.** Ce sont les photos de démonstration ; on peut les supprimer.
- **Mes retouches n'apparaissent pas dans le fichier d'origine.** C'est voulu : l'original n'est jamais modifié. Fichier > Exporter… pour obtenir la photo corrigée.
- **Imprimer est grisé.** Exporter en JPEG et imprimer depuis l'ordinateur.
- **Une photo HEIC d'iPhone ne s'ouvre pas.** La lecture de ce format n'est pas garantie : la convertir en JPEG.
- **La place manque.** L'application garde une copie des originaux : exporter, sauvegarder, puis supprimer les photos traitées.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : préférer un ordinateur pour trier et retoucher.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment trier rapidement les photos du camp ?
- Comment corriger une photo trop sombre sans l'abîmer ?
- Comment appliquer les mêmes réglages à toute une série ?
- Puis-je ouvrir les fichiers RAW de mon appareil ?
- Où sont gardées mes photos dans la version web ?
- Comment transférer ma bibliothèque sur un autre ordinateur ?
- Pourquoi mes photos ont-elles disparu ?

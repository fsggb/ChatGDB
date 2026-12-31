---
id: app-photoshop
titre: PhotoCraft, retouche d'images (tuile Photoshop)
theme: Applications
type: application
sources:
  - titre: PhotoCraft - README.md
    url: https://github.com/storytold/photocraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: PhotoCraft, Photoshop, retouche, image, photo, calques, masques, PSD, détourage, sélection, filtres, texte, affiche, PNG, JPEG, .psd, .jpg, .png, HEIC, supprimer le fond, enlever l'arrière-plan, montage photo, recadrer, logiciel photo
liens: app-lightroom, app-illustrator, app-indesign, applications-panorama
resume: PhotoCraft est l'éditeur d'images libre présenté dans l'intranet sous la tuile Photoshop. La fiche explique comment l'ouvrir, travailler avec calques, masques, calques de réglage, sélections, texte, formes, filtres et transformations, les formats ouverts et enregistrés dont le PSD, quelques raccourcis et les limites.
---

## À quoi sert PhotoCraft
Éditeur d'images libre et gratuit (MIT/Apache, équipe ArtCraft / storytold) dont les menus, raccourcis, panneaux et outils suivent Photoshop (« si vous connaissez Photoshop, vous connaissez PhotoCraft »). Hors ligne, sans compte. Usages scouts : retoucher les photos du camp, détourer une personne, monter une affiche de kermesse ou de vente de calendriers, préparer un visuel pour le site du groupe.

## Ouvrir PhotoCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Photoshop/ (tuile « Photoshop », rubrique Création). Ce n'est pas Adobe Photoshop.
- Sans compte ; images ouvertes depuis l'ordinateur (Ouvrir, ou dépôt sur la page) et rangées dans « Mes fichiers » à l'enregistrement (téléchargées si l'on n'est pas connecté).
- Interface en français, avec quelques libellés en anglais. Version servie au 23/12/2026 : 0.24.6.

## Fonctions principales
- **Calques** : groupes, masques d'écrêtage, masques de pixels et vectoriels, calques de remplissage, **calques de réglage** non destructifs (Niveaux, Courbes, Vibrance, Teinte/Saturation…), objets dynamiques avec filtres dynamiques, 27 modes de fusion, opacité, verrous, fusionner/aplatir.
- **Styles de calque** : ombre portée, ombre interne, lueurs, biseau et estampage, satin, contour, incrustations couleur/dégradé/motif.
- **Sélections** : rectangle, ellipse, lassos, baguette magique, sélection rapide, sélection d'objet, **Sélectionner le sujet**, Sélectionner et masquer (cheveux) ; calcul local, sans cloud.
- **Texte** : texte de point et de paragraphe modifiable sur le canevas, panneaux Caractère et Paragraphe.
- **Formes et tracés** : rectangle, ellipse, triangle, polygone, ligne, plume ; combinaisons, panneau Tracés.
- **Filtres** avec aperçu en direct : flous (gaussien, mouvement, objectif, galerie de flou), netteté, réduction du bruit, déformations, pixellisation, peinture à l'huile, nuages, éclairage…
- **Retouche** : correcteur localisé, correcteur, pièce, déplacement basé sur le contenu, yeux rouges, tampon de duplication, outil Supprimer ; pinceaux avec dynamique de forme et pression du stylet.
- **Transformation** : transformation manuelle (échelle, rotation, inclinaison, perspective), rotations et symétries exactes.
- **Historique** complet, pinceau d'historique ; actions enregistrables ; règles, repères, grille.
- **Exporter sous** (format, qualité, transparence, échelle, aperçu, estimation de taille), export rapide en PNG.
- Couleur : RVB, niveaux de gris, CMJN, Lab en 8, 16, 32 bits ; profils ICC, épreuvage.

## Pas à pas
### Détourer une photo pour une affiche
1. Ouvrir la photo (Fichier > Ouvrir, fichier de l'ordinateur).
2. Essayer d'abord le bouton « Remove background » affiché sous l'image ; sinon Sélection > Sélectionner le sujet ; affiner avec Sélectionner et masquer si nécessaire.
3. Transformer la sélection en masque de calque.
4. Ouvrir ou créer le fond de l'affiche, glisser le calque détouré, ajouter le texte (outil Texte) et un style de calque (ombre portée).
5. Enregistrer (Ctrl+S) en PSD pour garder les calques ; Exporter sous en PNG ou JPEG pour l'impression ou le web.
### Éclaircir une photo sombre sans l'abîmer
Ajouter un calque de réglage Niveaux ou Courbes ; le masquer sur une zone si besoin ; l'original n'est jamais modifié.

## Formats
- **PSD et PSB** (lecture et écriture, rendus fidèles), TIFF à calques, OpenRaster (lecture/écriture), format natif **.pcraft**.
- Lecture : Paint.NET PDN, GIMP XCF, Krita .kra, SVG (calques de formes), Affinity (lecture seule), HEIC.
- Images à plat : PNG, JPEG, TIFF, WebP, GIF, BMP, TGA, ICO, QOI, PNM, OpenEXR, HDR, FITS.
- Pas de lecture AVIF ni JPEG XL.

## Raccourcis
Raccourcis de Photoshop : Ctrl/⌘+J (calque par copie), Ctrl/⌘+Maj+D (resélectionner), Ctrl/⌘+Y (épreuvage), Ctrl/⌘+Maj+Y (alerte de gamme), Ctrl/⌘+F (palette de commandes), Ctrl/⌘+V coller.

## Limites
- Dans le navigateur : **ni sauvegarde automatique ni récupération** ; impression grisée ; deux polices fournies seulement (Inter, JetBrains Mono), sans accès aux polices de l'ordinateur.
- HEIC : lecture seulement.
- Projet jeune : vérifier le rendu des PSD complexes ; garder les originaux.
- Les fonctions « IA génératives » n'existent pas ; la sélection intelligente fonctionne localement.

## Problèmes fréquents et solutions
- **Mon travail a disparu après un rechargement.** Seul ce qui est enregistré est gardé, dans « Mes fichiers » : enregistrer en PSD (Ctrl+S) régulièrement et avant de fermer.
- **Je ne retrouve pas mon image.** Elle est dans le dossier Téléchargements ; sans nom choisi, elle s'appelle « Untitled-1.psd ».
- **Le destinataire ne peut pas ouvrir mon fichier.** Le PSD sert à continuer le travail. Pour envoyer, Fichier > Exporter en JPEG ou PNG.
- **Les textes d'un PSD changent d'aspect.** Leur police n'est pas disponible dans le navigateur. Demander une version où le texte est aplati, ou composer le texte dans un autre outil.
- **Imprimer est grisé.** Exporter en PNG ou JPEG, puis imprimer l'image depuis l'ordinateur.
- **Une image AVIF ou JPEG XL ne s'ouvre pas.** Ces formats ne sont pas lus : la convertir d'abord en JPEG ou PNG.
- **C'est lent ou « CPU Rendering » s'affiche.** Le navigateur calcule sans carte graphique : réduire la taille de l'image ou essayer un autre ordinateur.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : les panneaux sont serrés, préférer un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Est-ce le vrai Photoshop ? Puis-je ouvrir un fichier PSD ?
- Comment détourer une personne sur une photo ?
- Comment faire une affiche avec photo et texte ?
- Comment exporter en JPEG ou PNG pour le web ?
- Comment corriger une photo sans la détruire ?
- Pourquoi mon travail a-t-il disparu ?
- Pourquoi la police de mon texte a-t-elle changé ?
- Comment imprimer mon image ?

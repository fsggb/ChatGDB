---
id: app-aftereffects
titre: EffectCraft, animation et effets visuels (tuile After Effects)
theme: Applications
type: application
sources:
  - titre: EffectCraft - README.md
    url: https://github.com/storytold/effectcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: EffectCraft, After Effects, animation, motion design, compositing, titre animé, générique, images clés, effets, Lottie, expressions, rendu, .aep, .ecproj, intro vidéo, texte animé, générique de film, logo animé
liens: app-premiere, app-illustrator, applications-panorama
resume: EffectCraft est le compositeur et outil d'animation libre présenté dans l'intranet sous la tuile After Effects. La fiche explique son usage pour les titres animés et génériques, ses panneaux, calques, images clés, effets, la 3D, la file d'attente de rendu, les formats dont le Lottie et le projet .ecproj, et ses limites.
---

## À quoi sert EffectCraft
Compositeur libre (MIT/Apache, équipe ArtCraft / storytold) pour titres animés, motion design et compositing, avec les panneaux et raccourcis habituels d'After Effects. Usages scouts : générique animé du film de camp, logo du groupe qui s'anime, transition originale, animation légère pour un site (Lottie).

## Ouvrir EffectCraft
- Dans l'intranet : https://fsggb.github.io/intranet/AfterEffects/ (tuile « After Effects », rubrique Création). Ce n'est pas Adobe After Effects.
- Sans compte ; projets et rendus enregistrés sur l'ordinateur.
- Interface en partie en français (environ la moitié des textes). Un projet de démonstration est ouvert au départ. Version servie au 23/12/2026 : 0.27.0.
- Premier chargement lourd (environ 17 Mo) : préférer le Wi-Fi.

## Interface
Panneaux Projet, Composition, Timeline (montage), Calque, Métrage, Options d'effet, Outils, Aperçu, Effets et paramètres prédéfinis, Audio, Info, Paragraphe, Caractère, Aligner, File d'attente de rendu.

## Fonctions principales
- **Calques** : solides, formes, texte, métrage, compositions imbriquées, objets nuls, calques de réglage, caméras, lumières ; parentage, caches, 38 modes de fusion, flou de mouvement.
- **Images clés** : linéaires, Bézier, maintien, lissage de vitesse (F9), éditeur de graphiques.
- **Temps** : remappage, étirement, inversion, image figée, marqueurs.
- **Formes et masques** (réduire le tracé, répéteur…), **texte** avec animateurs, **expressions** JavaScript (`wiggle`, `loopOut`…), outils marionnette.
- **308 effets** (flou, correction colorimétrique, distorsion, génération, incrustation, simulation de particules, pluie, lueur…), styles de calque.
- **3D** : calques 3D, caméras à profondeur de champ, lumières avec ombres.

## Pas à pas : titre animé pour le film du camp
1. Nouvelle composition (1920 × 1080, durée 5 s).
2. Calque de texte : « Camp d'été 2026 ».
3. Appuyer sur P (position) et S (échelle), poser des images clés au début et à 1 s ; F9 pour adoucir.
4. Ajouter un effet (lueur, par exemple) depuis Effets et paramètres prédéfinis.
5. Ajouter à la file d'attente de rendu, sortie H.264 MP4 (ou ProRes avec alpha pour incruster dans FilmCraft).

## Formats
- Projet : `.ecproj` (JSON versionné lisible).
- Rendu : H.264 MP4, ProRes MOV (avec alpha), HEVC, AV1, WebM (VP9/AV1), séquences PNG, JPEG, TIFF, Targa, EXR, GIF animé, WAV/AIFF.
- **Lottie** : export (Fichier > Exporter > Lottie JSON…, `.json` ou `.lottie`) et import (Fichier > Importer > Lottie…).

## Raccourcis
Propriétés de calque : A (point d'ancrage), P (position), S (échelle), R (rotation), T (opacité), M (masques), F (contour progressif), E (effets), L, U ; double frappe (AA, PP…) ; Maj pour ajouter une propriété ; Alt+Maj+A/P/S/R/T pour poser une image clé ; F9 lissage de vitesse ; Ctrl+` déplier les calques.

## Limites
- Très jeune, alpha (environ 45 % prêt pour un vrai travail) ; pas de plugins After Effects.
- Projets **.aep** : des menus d'import et d'export existent (Fichier > Importer ou Exporter > Adobe After Effects Project…), mais la conversion est partielle ; nous ne l'avons pas essayée.
- Roto Brush et suivi de visage demandent des modèles à télécharger : indisponibles depuis l'intranet.
- Dans le navigateur, trois polices seulement : Inter, Noto Serif, JetBrains Mono.

## Problèmes fréquents et solutions
- **Retrouver mon travail.** La dernière session est gardée dans le navigateur et rouverte à la visite suivante, sur le même appareil. Enregistrer quand même le `.ecproj` : effacer les données du site supprime la session.
- **Mon rendu arrive en fichier ZIP.** C'est normal quand il y a plusieurs fichiers, par exemple une séquence d'images : décompresser l'archive.
- **La police de mon titre n'est pas disponible.** Choisir l'une des trois polices fournies, ou importer le titre comme image PNG transparente.
- **La lecture saccade.** Baisser la résolution d'aperçu et raccourcir la composition ; le rendu final n'en dépend pas.
- **Le navigateur manque de place.** Réglages > Disque > Browser Storage permet de voir et de vider ce qui est gardé.
- **Une commande est en anglais.** La traduction est incomplète.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : il est pratiquement inutilisable sur un petit écran, prendre un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment faire un titre animé pour le film du camp ?
- Est-ce le vrai After Effects ? Puis-je ouvrir un .aep ?
- Comment exporter une animation pour un site web (Lottie) ?
- Quels raccourcis pour afficher les propriétés d'un calque ?
- Où est gardé mon projet d'animation ?
- Pourquoi mon rendu est-il un ZIP ?

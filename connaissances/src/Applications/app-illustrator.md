---
id: app-illustrator
titre: VectorCraft, dessin vectoriel (tuile Illustrator)
theme: Applications
type: application
sources:
  - titre: VectorCraft - README.md
    url: https://github.com/storytold/vectorcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: VectorCraft, Illustrator, vectoriel, logo, insigne, écusson, SVG, PDF, plume, Pathfinder, dégradé, affiche, ai, EPS, .ai, .svg, .eps, dessin, tracé, découpe laser, broderie, badge, logo du groupe
liens: app-photoshop, app-indesign, app-figma, app-draw, applications-panorama
resume: VectorCraft est le logiciel libre d'illustration vectorielle présenté dans l'intranet sous la tuile Illustrator. La fiche explique son usage pour créer logos, insignes et affiches, ses outils (plume, Pathfinder, Concepteur de formes, dégradés, texte), les formats SVG, PDF et .ai qu'il lit et écrit, et ses limites.
---

## À quoi sert VectorCraft
Logiciel libre d'illustration vectorielle (MIT/Apache, équipe ArtCraft / storytold) aux outils, menus, panneaux et raccourcis familiers d'Illustrator : plume, sélection directe, Pathfinder, repères commentés, Aspect, Nuancier, Calques. Le vectoriel s'agrandit sans perte. Usages scouts : logo ou écusson de patrouille, foulard, insigne, plan stylisé du camp, affiche, fichier SVG pour une découpe laser ou de la broderie.

## Ouvrir VectorCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Illustrator/ (tuile « Illustrator », rubrique Création). Ce n'est pas Adobe Illustrator.
- Sans compte ; fichiers sur l'ordinateur. Interface en français (quelques textes en anglais). Version servie au 23/12/2026 : 0.27.0.
- L'accueil propose A4, Letter, web, téléphone, carte postale, carré pour réseaux sociaux.

## Fonctions principales
- Outils de dessin et de tracés (plume, sélection directe…), booléens exacts (**Pathfinder**, **Concepteur de formes**).
- Peinture, dégradés, panneau Aspect, transparence ; nuances.
- Texte avec styles, chaînage, texte bidirectionnel (hébreu/arabe) ; texte vertical initial.
- Révolution 3D (initiale) ; 57 filtres d'effets de type pixel avec galerie d'effets.
- Exporter pour écrans ; impression (Ctrl+P) ; assemblage (Package) ; scripts ; variables alimentées par un fichier CSV (séries de cartes ou de badges).
- Annulation illimitée.

## Pas à pas : écusson de patrouille
1. Ouvrir la tuile Illustrator, choisir un format de départ (A4 par exemple).
2. Dessiner la forme de l'écusson (ellipse ou forme à la plume), l'animal totem avec la plume.
3. Combiner ou découper les formes avec Pathfinder ou le Concepteur de formes.
4. Remplir avec les couleurs de la patrouille (Nuancier), ajouter le nom (outil Texte).
5. Enregistrer au format natif `.vectorcraft`, exporter en SVG (vectoriel) ou PDF pour l'imprimeur, en PNG pour un réseau social.

## Formats
- Natif : `.vectorcraft` (JSON documenté).
- Import et export : **SVG**, **PDF**, `.ai` compatible PDF (y compris PDF/X), EPS, DXF, EMF/WMF ; export PNG, JPEG, WebP, PSD.
- Ouverture : SVGZ, modèles, GIF, TIFF, BMP, JPEG XL ; PSD/PSB (calques), anciens .ai version 7 ; documents Affinity (.af, .afdesign, .afpub…) en lecture.

## Limites
- Alpha (environ 70 % selon ses auteurs).
- Échange de fichiers .ai réels encore imparfait ; 3D et matériaux limités ; pas de fonctions d'IA générative.

## Problèmes fréquents et solutions
- **Mon travail a disparu après un rechargement.** Lors d'un essai, un document non enregistré n'est pas revenu et aucune copie de secours n'était proposée : enregistrer souvent (Ctrl+S).
- **Quel format choisir pour enregistrer ?** `.vectorcraft` pour continuer le travail, SVG pour une découpe laser ou un site, PDF pour l'imprimeur, PNG pour un message ou un réseau social.
- **Le destinataire ne peut pas ouvrir mon fichier `.vectorcraft`.** Lui envoyer un PDF ou un SVG (Fichier > Enregistrer sous ou Exporter).
- **Un fichier .ai s'ouvre mal.** Seuls les .ai compatibles PDF et les anciens .ai version 7 sont lus, avec des écarts possibles : demander un PDF ou un SVG.
- **Mon document est au format américain.** Letter est le premier modèle proposé : choisir A4.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : il est pratiquement inutilisable sur un petit écran, prendre un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment dessiner un logo ou un écusson de patrouille ?
- Est-ce le vrai Illustrator ? Puis-je ouvrir un fichier .ai ?
- Comment exporter en SVG ou PDF pour un imprimeur ?
- Quelle différence avec PhotoCraft (Photoshop) ?
- Quel format envoyer à un imprimeur ou pour une découpe laser ?
- Mon dessin non enregistré peut-il être récupéré ?

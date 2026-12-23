---
id: app-figma
titre: FigCraft, maquettes d'interfaces et prototypes (tuile Figma)
theme: Applications
type: application
sources:
  - titre: FigCraft - README.md
    url: https://github.com/storytold/figcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: FigCraft, Figma, maquette, interface, prototype, frame, auto layout, composant, variables, design, site web, application, collaboration, partage, .fig, .figcraft, maquette de site, partage bloqué, tableau blanc, visuel, réseaux sociaux
liens: app-illustrator, app-indesign, app-draw, applications-panorama
resume: FigCraft est l'outil libre de design d'interfaces et de prototypage présenté dans l'intranet sous la tuile Figma. La fiche décrit ses fonctions (frames, auto layout, composants, variables, réseaux vectoriels, prototypes), les formats .figcraft, SVG, PNG et PDF, et comment travailler à plusieurs alors que le partage en ligne est bloqué.
---

## À quoi sert FigCraft
Logiciel libre (MIT/Apache, équipe ArtCraft / storytold) de conception d'interfaces au fonctionnement familier de Figma : barre d'outils, panneau Calques, panneau Design, menus et raccourcis habituels. Usages scouts : maquette du site du groupe ou d'une application, visuels pour réseaux sociaux en série (composants), carte d'invitation, prototype cliquable d'un jeu.

## Ouvrir FigCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Figma/ (tuile « Figma », rubrique Création). Ce n'est pas Figma.
- Sans compte ; fichiers `.figcraft` sur l'ordinateur. Interface en français quand le navigateur l'est, avec quelques textes en anglais. Version servie au 23/12/2026 : 0.21.0.
- Le menu principal est l'icône en haut à gauche ; Ctrl/⌘+K cherche une action.

## Fonctions principales
- **Auto layout** horizontal/vertical, retour à la ligne et grille, marges, espacements, dimensionnement Hug / Fill / Fixed ; contraintes et grilles de mise en page.
- **Composants** et instances avec remplacements, ensembles de variantes, propriétés ; panneau Ressources.
- **Styles et variables** (couleur, nombre, texte, booléen) avec modes.
- **Réseaux vectoriels** : plume, crayon, mode d'édition vectorielle, Concepteur de formes, opérations booléennes.
- Remplissages : couleurs, dégradés, images ; ombres, flous, bruit, texture, verre ; masques.
- **Texte** modifiable sur le canevas, styles de texte, OpenType, texte de droite à gauche.
- **Prototypes** : connexions, déclencheurs, actions, transitions animées, variables et conditions, mode présentation avec cadres d'appareils ; mesure (Alt), mode Inspect, annotations.
- Plugins WebAssembly en bac à sable.

## Pas à pas : maquette de la page d'accueil du site du groupe
1. Créer une frame au format ordinateur ou téléphone.
2. Construire l'en-tête en auto layout (logo, menu) ; en faire un composant.
3. Ajouter les blocs (photo, texte, bouton) ; définir des styles de couleur aux couleurs du groupe.
4. Relier le bouton à une autre frame (prototype) et lancer la présentation.
5. Enregistrer en `.figcraft` ; exporter les visuels en PNG, SVG ou PDF.

## Formats
`.figcraft` (archive sur le disque) ; SVG, PNG, JPG, WebP et PDF en import et export (dans le navigateur, convertir d'abord les TIFF en PNG ou JPEG) ; fichiers `.fig` ouverts au mieux ; JSON de l'API REST de Figma (avec prototypes et variables).

## Travailler à plusieurs
Le partage en direct (Partager > Commencer le partage) passe par un serveur extérieur : **il ne fonctionne pas depuis l'intranet**, qui bloque toute connexion vers l'extérieur. C'est aussi une protection : rien ne sort de l'appareil. Pour travailler à plusieurs, s'envoyer le fichier `.figcraft` à tour de rôle, en changeant le nom à chaque version (maquette-v2, maquette-v3).

## Limites
- Jeune projet ; les fichiers .fig s'ouvrent « au mieux ».
- Depuis l'intranet, tout ce qui demande Internet est bloqué : partage en ligne, code d'invitation, bibliothèques d'icônes en ligne.
- Import Sketch et Penpot, vidéos : version de bureau seulement.

## Problèmes fréquents et solutions
- **« Couldn't publish to the server » s'affiche.** Le partage en ligne est bloqué depuis l'intranet, ce n'est pas une panne de votre réseau : s'envoyer le fichier.
- **Je ne retrouve pas mon travail.** Enregistrer avec Ctrl+S : un fichier `.figcraft` arrive dans Téléchargements (« Untitled.figcraft » sans nom choisi). Le rouvrir depuis le menu Fichier. Ne pas compter sur le navigateur pour le garder.
- **Le destinataire ne peut pas ouvrir le `.figcraft`.** Lui envoyer un PNG ou un PDF ; « Exporter la page en PNG » est dans le panneau de droite.
- **Les polices ne sont pas les bonnes.** Dans Chrome ou Edge, « Use fonts installed on this computer… » charge celles de l'ordinateur après autorisation.
- **Un fichier .fig s'ouvre mal.** Il est lu au mieux : demander aussi un export SVG ou PDF.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : elle est à peu près utilisable pour regarder, un ordinateur est conseillé pour créer.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Avec quoi faire la maquette du site du groupe ?
- Est-ce le vrai Figma ? Puis-je ouvrir un fichier .fig ?
- Comment travailler à plusieurs sur le même fichier, et est-ce sûr ?
- Comment exporter mes visuels en PNG ou SVG ?
- Pourquoi le partage en ligne échoue-t-il ?
- Où est enregistré mon fichier .figcraft ?

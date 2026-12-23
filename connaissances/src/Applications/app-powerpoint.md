---
id: app-powerpoint
titre: DeckCraft, présentations (tuile PowerPoint)
theme: Applications
type: application
sources:
  - titre: DeckCraft - README.md
    url: https://github.com/storytold/deckcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: DeckCraft, PowerPoint, présentation, diaporama, pptx, diapositive, thème, animation, transition, diaporama photos, réunion de parents, PDF, GIF, .pptx, .ppt, .deckcraft, diapo, slides, projeter, imprimer, anglais
liens: app-word, app-excel, app-premiere, applications-panorama
resume: DeckCraft est l'application de présentations libre présentée dans l'intranet sous la tuile PowerPoint. La fiche explique comment l'ouvrir, construire un diaporama avec thèmes, formes, images, tableaux et animations, le présenter en plein écran, et l'enregistrer en .pptx ou l'exporter en PDF, images ou GIF. L'interface est en anglais et Enregistrer produit un .deckcraft : passer par Save As pour un .pptx.
---

## À quoi sert DeckCraft
Logiciel libre et gratuit de présentations (MIT/Apache, équipe ArtCraft / storytold) qui ouvre les fichiers **.pptx** et peut enregistrer dans ce format. Usages scouts : réunion de rentrée avec les parents, présentation du camp d'été, diaporama photos d'une sortie, formation de chefs, veillée avec projection.

## Ouvrir DeckCraft
- Dans l'intranet : https://fsggb.github.io/intranet/PowerPoint/ (tuile « PowerPoint », rubrique Bureautique). Ce n'est pas Microsoft PowerPoint.
- Sans compte ; ouverture par le sélecteur de fichiers, enregistrement par téléchargement.
- **Interface en anglais** dans la version servie (0.20.0 au 23/12/2026), sans réglage de langue.
- Elle s'ouvre sur un exemple (« Northern Lights ») : faire File > New pour une présentation neuve.

## Fonctions principales
- **Construire** : masques de diapositives et onze dispositions à espaces réservés, huit thèmes originaux (couleurs et polices), sections, notes, commentaires, en-têtes et pieds, tailles de diapositives personnalisées.
- **Dessiner** : plus de 150 formes prédéfinies, connecteurs collés aux formes, dessin libre, fusion de formes, dégradés, motifs, ombres, lueurs, reflets.
- **Écrire** : texte modifiable sur place, puces et numérotation, colonnes, ajustement automatique, liens.
- **Contenus** : images (rognage, corrections), tableaux avec styles, graphiques, SmartArt de base, audio et vidéo.
- **Présenter** : transitions (dont Morph), animations d'entrée/emphase/sortie et trajectoires, diaporama plein écran, mode présentateur, stylet, minutage des répétitions.

## Pas à pas : diaporama de la réunion de parents
1. Ouvrir la tuile PowerPoint, File > New, choisir un thème.
2. Diapositive de titre : nom du groupe, date. Ajouter des diapositives (disposition Titre et contenu) : programme, camp, budget, contacts.
3. Insérer les photos du dernier camp (rogner si besoin), un tableau des dates.
4. Ajouter une transition sobre, écrire les notes de l'orateur.
5. Lancer le diaporama : bouton orange « Present ».
6. File > Save As, type « PowerPoint Presentation (*.pptx) », Download ; File > Export > Create PDF Document pour l'envoi aux familles.

## Formats
- **Enregistrer (Ctrl+S) télécharge un `.deckcraft`**, le format propre à l'application, que Microsoft PowerPoint ne lit pas. Pour un **.pptx**, passer par File > Save As.
- Ouvre .pptx, .potx, .ppsx et les anciens .ppt, .pot, .pps (97-2003, à réenregistrer sous un autre nom).
- Exporte : **PDF** (diapositives, pages de notes, documents à distribuer, texte sélectionnable), **PNG/JPEG**, **GIF animé** de la présentation, plan.
- Médias : audio MP3, AAC, FLAC, ALAC, Ogg, Opus, WAV, AIFF ; vidéo H.264, HEVC, VP9, AV1.

## Limites
- Dans le navigateur : pas de récupération ; la vue du présentateur (notes) ne s'ouvre pas dans une fenêtre séparée.
- Alpha : environ 55 % prêt pour un usage réel ; certaines présentations complexes peuvent différer de PowerPoint.

## Ce que ChatGDB fait dans PowerPoint
- ChatGDB ouvre PowerPoint dans son volet et l'utilise comme une personne, avec une souris visible : il voit l'écran (captures avec repères, captures agrandies pour viser précisément), clique, tape au clavier, passe à la ligne avec Entrée.
- Pour mettre en forme, il **sélectionne d'abord** le texte (double-clic sur un mot, triple-clic sur une ligne, clic puis Maj+clic, Maj+flèches, Ctrl+A), puis utilise le ruban ou les raccourcis (Ctrl+B gras, Ctrl+I italique, Ctrl+U souligné).
- Tout le reste passe par le ruban ou la recherche de commandes ; les libellés sont en anglais.

## Retrouver les menus en anglais
Fichier = File ; Nouveau = New ; Enregistrer sous = Save As ; Exporter = Export ; Imprimer = Print ; Insertion = Insert ; Diaporama = Slide Show ; Présenter = Present ; pouces ou centimètres : Preferences (Inches / Centimeters).

## Problèmes fréquents et solutions
- **PowerPoint refuse mon fichier `.deckcraft`.** Le rouvrir dans l'application de l'intranet, puis File > Save As > « PowerPoint Presentation (*.pptx) » > Download.
- **Ma présentation a disparu après un rechargement.** Le navigateur ne la garde pas : enregistrer souvent, puis rouvrir le fichier avec File > Open.
- **Je tombe sur une présentation inconnue.** C'est l'exemple de démarrage : File > New ou File > Open.
- **Comment imprimer ?** File > Print télécharge un PDF prêt à imprimer : l'ouvrir et l'imprimer depuis le lecteur de PDF. Plusieurs diapositives par page : File > Export > Create Handouts.
- **La présentation ne ressemble pas à l'original.** Les fichiers complexes peuvent différer : garder l'original et tester sur l'ordinateur qui projettera. Un PDF évite les surprises, mais sans animations.
- **Je ne trouve pas le français.** Il n'existe pas encore dans la version servie.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : préférer un ordinateur pour construire et projeter.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Est-ce le vrai PowerPoint ? Puis-je ouvrir un .pptx ?
- Comment présenter en plein écran avec mes notes ?
- Comment transformer ma présentation en PDF ou en GIF ?
- Peut-on mettre une vidéo ou de la musique dans une diapositive ?
- Pourquoi mon fichier s'appelle-t-il .deckcraft ?
- Comment mettre l'interface en français ?
- Comment imprimer mes diapositives ?

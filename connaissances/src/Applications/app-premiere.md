---
id: app-premiere
titre: FilmCraft, montage vidéo (tuile Premiere Pro)
theme: Applications
type: application
sources:
  - titre: FilmCraft - README.md
    url: https://github.com/storytold/filmcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: FilmCraft, Premiere, montage vidéo, film de camp, timeline, découpe, transitions, titres, sous-titres, étalonnage, son, MP4, H.264, export, .mp4, .mov, .prproj, .fcproj, .srt, monter une vidéo, couper une vidéo, logiciel vidéo, film
liens: app-aftereffects, app-protools, app-lightroom, app-powerpoint, applications-panorama
resume: FilmCraft est le logiciel libre de montage vidéo présenté dans l'intranet sous la tuile Premiere Pro. La fiche explique comment monter le film du camp (importer, couper, assembler, titres, sous-titres, musique, étalonnage), exporter en MP4, les formats acceptés, les raccourcis de montage et les limites.
---

## À quoi sert FilmCraft
Logiciel libre de montage non linéaire (MIT/Apache, équipe ArtCraft / storytold), avec les panneaux, espaces de travail, outils et raccourcis habituels de Premiere Pro. Codecs écrits en Rust, sans FFmpeg. Usages scouts : film souvenir du camp, vidéo de présentation du groupe, reportage d'une sortie, sous-titrage d'une vidéo.

## Ouvrir FilmCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Premiere/ (tuile « Premiere Pro », rubrique Création). Ce n'est pas Adobe Premiere Pro.
- Sans compte ; médias ouverts depuis l'ordinateur, export téléchargé. Le même moteur tourne dans le navigateur (WebAssembly) ; préférer de courts projets dans le navigateur.
- Interface en français, avec des panneaux restés en anglais. Un projet de démonstration est ouvert au départ. Version servie au 23/12/2026 : 0.21.1.

## Interface
Trois modes en haut : Importer, Édition, Exporter. Moniteurs Source et Programme, chutiers avec vignettes, timeline multipiste ; espaces de travail Montage, Assemblage, Couleur, Effets, Audio ; panneaux ancrables ; historique illimité.

## Fonctions principales
- **Montage** : montage trois points (entrée/sortie dans la source, insertion ou recouvrement), outils de raccord (ripple, roll, slip, slide, étirement, rasoir), moniteur de raccord, marqueurs, imbrication, suppression avec décalage, magnétisme.
- **Couleur** : correction de base (température, exposition, contraste…), huit looks créatifs, courbes, roues chromatiques, correction secondaire TSL, vignettage.
- **Effets** : plus de 90 effets vidéo et environ 30 transitions (fondu enchaîné, fondu au noir…), position/échelle/rotation/opacité par clip, images clés.
- **Audio** : vumètres de loudness (EBU R128), égaliseur, débruitage, limiteur, réverbération ; mixeurs de pistes et de clips, automation.
- **Titres et sous-titres** : outils Texte, Forme, Plume sur le moniteur ; pistes de sous-titres, import/export SRT, WebVTT, SCC, incrustation à l'export.
- **Projet** : fichier `.fcproj` (Fichier > Enregistrer).

## Pas à pas : le film du camp
1. Importer les vidéos et photos du camp (et une musique libre de droits) dans un chutier.
2. Ouvrir un clip dans le moniteur Source, marquer l'entrée et la sortie, insérer (`,`) ou recouvrir (`.`) dans la timeline.
3. Raccourcir ou ajuster avec les outils de raccord ; couper au rasoir.
4. Ajouter des fondus enchaînés entre les plans, un titre au début, des sous-titres si besoin.
5. Poser la musique sur une piste audio, régler les niveaux (vumètres).
6. Mode Exporter : H.264 en 1080p est proposé ; cliquer sur Exporter et garder l'onglet ouvert jusqu'à la fin.
7. Enregistrer aussi le projet (`.fcproj`) et garder les vidéos d'origine.

## Formats
- Décodage : H.264, HEVC, ProRes, VP8, VP9, AV1, DNxHD/DNxHR, MJPEG ; audio AAC, Opus, MP3, FLAC, ALAC, Vorbis, PCM ; conteneurs MP4/MOV, Matroska/WebM, AVI, MXF, MPEG-TS ; images PNG, JPEG, GIF, WebP, TIFF, BMP.
- Export : **MP4 H.264 + AAC**, ProRes, DNxHR, Motion JPEG, MXF, séquences PNG, GIF animé, WAV.
- Échange de timelines : FCP 7 XML, FCPXML, OpenTimelineIO, EDL CMX 3600, AAF, OMF ; marqueurs en CSV.

## Raccourcis
`,` insérer, `.` recouvrir, `;` extraire sans décalage (lift), `'` extraire ; `J`/`K`/`L` en raccord dynamique (arrière, arrêt et validation, avant) ; `Q`/`W` raccord jusqu'à la tête de lecture ; `E` étendre le raccord ; Alt+←/→ décaler d'une image ; Ctrl/⌘+K ajouter un point de montage ; Ctrl/⌘+Alt+K éditeur de raccourcis.

## Limites
- Alpha (environ 56 % prêt pour la production réelle) ; lent sur de grosses séquences (étalonnage et export sur processeur).
- Pas d'import de projets .prproj ; pas de plugins.
- Dans le navigateur : pas d'export HEVC ni AV1, pas de transcription automatique de la parole (importer un fichier SRT ou taper les sous-titres), pas de proxys, d'aperçus de rendu ni de suivi de masque.
- Les fichiers de téléphones et caméras sont moins testés.

## Problèmes fréquents et solutions
- **Je retrouve la démonstration au lieu de mon film.** L'application garde des copies de récupération dans le navigateur, mais lors d'un essai une modification n'est pas revenue après rechargement. Essayer Fichier > « Récupérer les modifications non enregistrées », et surtout enregistrer le projet soi-même.
- **Le projet enregistré s'appelle « download ».** Constaté lors d'un essai : le renommer avec l'extension `.fcproj` avant de le rouvrir.
- **L'export est très long.** Le calcul se fait dans le navigateur : essayer sur une courte séquence, fermer les autres onglets, ne pas mettre l'ordinateur en veille.
- **Pas de son à la lecture.** Le navigateur attend un premier clic dans la page avant de jouer du son.
- **Une vidéo de téléphone ne s'ouvre pas ou saccade.** La convertir en MP4 H.264 et réimporter.
- **La transcription automatique est grisée.** Elle n'existe pas dans cette version.
- **Un projet .prproj ne s'ouvre pas.** Demander un export XML (Final Cut Pro XML) depuis Premiere Pro, qui s'importe.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : il est pratiquement inutilisable sur un petit écran, prendre un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment monter le film du camp et l'exporter en MP4 ?
- Comment ajouter des sous-titres ou un titre ?
- Est-ce le vrai Premiere Pro ? Puis-je ouvrir un projet .prproj ?
- Quels formats vidéo sont acceptés ?
- Pourquoi l'export est-il si long ?
- Comment retrouver mon projet de montage ?
- Les sous-titres automatiques fonctionnent-ils ?

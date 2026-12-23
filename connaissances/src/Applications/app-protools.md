---
id: app-protools
titre: SoundCraft, studio audio et mixage (tuile Pro Tools)
theme: Applications
type: application
sources:
  - titre: SoundCraft - README.md
    url: https://github.com/storytold/soundcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: SoundCraft, Pro Tools, audio, son, enregistrement, mixage, chant, veillée, podcast, MIDI, WAV, FLAC, MP3, bounce, égaliseur, .wav, .mp3, .flac, .ptx, micro, enregistrer sa voix, montage audio, musique, chorale
liens: app-premiere, app-aftereffects, applications-panorama
resume: SoundCraft est la station audionumérique libre présentée dans l'intranet sous la tuile Pro Tools. La fiche explique comment enregistrer, monter et mixer du son (chants de veillée, podcast, bande son du film de camp), ses fenêtres Édition et Mixage, plugins, MIDI, les formats audio, les raccourcis et les limites.
---

## À quoi sert SoundCraft
Station audionumérique libre (MIT/Apache, équipe ArtCraft / storytold), au fonctionnement de Pro Tools : fenêtre **Édition** pour arranger et monter, fenêtre **Mixage** pour équilibrer. Usages scouts : enregistrer les chants de la veillée ou de la chorale de groupe, monter un podcast ou une émission de camp, préparer la bande son d'un film ou d'un spectacle, nettoyer un enregistrement.

## Ouvrir SoundCraft
- Dans l'intranet : https://fsggb.github.io/intranet/ProTools/ (tuile « Pro Tools », rubrique Création). Ce n'est pas Avid Pro Tools.
- Sans compte ; fichiers sur l'ordinateur.
- **Interface en anglais** au départ ; la traduction française est partielle et son réglage est grisé dans Setup > Preferences.
- Une session de démonstration (« Midnight Groove ») est ouverte : File > New pour commencer la sienne. Version servie au 23/12/2026 : 0.21.0.

## Fonctions principales
- **Montage** : modes Shuffle, Slip, Spot, Grid ; outils Smart, Sélecteur, Main, Trim, Crayon, Zoom, Scrub ; couper, copier, coller, dupliquer, répéter, séparer, insérer du silence, supprimer les silences ; fondus et fondus enchaînés ; playlists et comping ; gain de clip ; annuler pour tout.
- **Mixage** : volume et panoramique avec automation, envois, bus, entrées aux, VCA, solo/muet, inversion de phase, compensation de latence.
- **Automation** : Write, Touch, Latch, Trim.
- **Plugins** fournis : égaliseurs, compresseur/limiteur, gate, de-esser, réverbérations, délai, chorus, flanger, saturation, changement de hauteur, synthé, boîte à rythmes, sampler ; plugins CLAP ; traitement hors ligne (AudioSuite).
- **MIDI** : pistes instrument et MIDI, piano roll, partition, quantification, conversion audio vers MIDI d'une mélodie chantée.
- **Enregistrement** : punch-in, pré/post-roll, enregistrement en boucle (une playlist par prise), sauvegarde automatique (version de bureau).
- **Tempo** : carte de tempo et de mesure, Elastic Audio (étirement sans changer la hauteur).

## Pas à pas : enregistrer et mixer un chant de veillée
1. Créer des pistes (Ctrl/⌘+Maj+N) : par exemple une piste mono par micro.
2. Armer la piste, autoriser le micro si le navigateur le demande, lancer l'enregistrement ; faire plusieurs prises en boucle si besoin.
3. Dans la fenêtre Édition, garder la meilleure prise, couper les débuts et fins, ajouter des fondus.
4. Ctrl/⌘+= pour passer à la fenêtre Mixage : régler les volumes, ajouter un égaliseur et une réverbération.
5. File > **Bounce Mix…** : exporter le mix en WAV, AIFF ou FLAC. C'est ce fichier audio qu'on partage.
6. File > Save Session : garder la session (`.scraftz`) pour la reprendre.

## Formats
- Entrée et sortie : WAV/BWF/RF64, AIFF/AIFC, FLAC.
- Entrée seulement : MP3, Ogg Vorbis, AAC, ALAC, CAF, son des vidéos MP4/MOV ; fichiers MIDI standard.
- Bounce : mix ou stems en WAV, AIFF, FLAC, 16/24/32 bits flottants.

## Raccourcis
Espace lecture/arrêt ; Ctrl/⌘+= bascule Mixage/Édition ; F1 à F4 modes d'édition ; F5 à F10 outils ; Ctrl/⌘+E séparer ; Ctrl/⌘+D dupliquer ; Entrée nouveau marqueur ; Ctrl/⌘+Maj+N nouvelles pistes. Setup liste aussi les raccourcis.

## Limites
- Pré-alpha (environ 40 % pour un usage réel) : échange de sessions encore incomplet ; les sessions Pro Tools (.ptx) et OMF ne s'ouvrent pas, l'AAF seulement en version de bureau.
- Dans le navigateur : pas de clavier ni de contrôleur MIDI.
- Pas d'export MP3 direct (exporter en WAV ou FLAC).

## Problèmes fréquents et solutions
- **Aucun son.** Cliquer une fois dans la page : le navigateur bloque le son avant le premier clic. Vérifier ensuite que la piste n'est pas en muet (M).
- **« No audio input device » s'affiche.** Aucun micro n'est vu : le brancher, autoriser le micro pour l'intranet dans le navigateur, puis recharger. L'enregistrement au micro n'a pas été essayé par nos soins : faire un essai avant la veillée, ou enregistrer au téléphone et importer le fichier.
- **Ma session a disparu après un rechargement.** Elle n'est pas gardée par le navigateur (constaté lors d'un essai) : File > Save Session, puis File > Open pour la reprendre.
- **Le destinataire ne peut pas lire mon fichier.** Un `.scraftz` est une session, pas un son : faire File > Bounce Mix….
- **J'ai besoin d'un MP3.** L'application n'en fait pas : exporter en WAV ou FLAC, puis convertir avec un autre logiciel.
- **Importer un son.** File > Import > Audio (Ctrl/⌘+Maj+I).
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : il est pratiquement inutilisable sur un petit écran, prendre un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Comment enregistrer les chants de la veillée et en faire un fichier audio ?
- Comment monter un podcast de camp ?
- Est-ce le vrai Pro Tools ? Quels formats audio sont acceptés ?
- Comment exporter mon mixage ?
- Pourquoi n'y a-t-il pas de son ?
- Pourquoi le micro n'est-il pas détecté ?
- L'application existe-t-elle en français ?

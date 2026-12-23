---
id: app-indesign
titre: DesignCraft, mise en page (tuile InDesign)
theme: Applications
type: application
sources:
  - titre: DesignCraft - README.md
    url: https://github.com/storytold/designcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: DesignCraft, InDesign, mise en page, PAO, journal, brochure, flyer, gazette de camp, carnet, livret, IDML, PDF, EPUB, styles de paragraphe, gabarits, .indd, .idml, magazine, gazette, publication, dépliant, interface en anglais, langue, A5
liens: app-word, app-photoshop, app-illustrator, applications-panorama
resume: DesignCraft est le logiciel libre de mise en page présenté dans l'intranet sous la tuile InDesign. La fiche explique son usage pour gazettes, livrets et flyers, ses fonctions (pages parents, blocs de texte chaînés, styles, tableaux, habillage), comment ouvrir, placer et exporter dans le navigateur, et les formats IDML, PDF et EPUB.
---

## À quoi sert DesignCraft
Logiciel libre de PAO / mise en page (MIT/Apache, équipe ArtCraft / storytold), au fonctionnement familier d'InDesign : planches et pages parents (gabarits), blocs de texte chaînés, styles de paragraphe et de caractère, tableaux, habillage. Usages scouts : gazette de camp, journal de groupe, livret de veillée, carnet de chants (sans paroles protégées), flyer d'inscription, brochure de présentation aux parents.

## Ouvrir DesignCraft
- Dans l'intranet : https://fsggb.github.io/intranet/InDesign/ (tuile « InDesign », rubrique Création). Ce n'est pas Adobe InDesign.
- Dans le navigateur : **Ouvrir** et **Importer (Place)** utilisent le sélecteur de fichiers (dépôt de fichiers possible) ; **Enregistrer** et **Exporter** téléchargent le fichier.
- « Open sample magazine » (Ouvrir un magazine d'exemple), sur l'accueil, montre un document complet.
- Version servie au 23/12/2026 : 0.23.0.

## Mettre l'interface en français
L'application démarre en **anglais**. Ctrl+K (Edit > Preferences), rubrique General, **Interface Language : Français**, puis OK. Si l'anglais revient à une visite suivante, refaire ce réglage. Une partie des textes reste en anglais.

## Fonctions principales
- Typographie soignée : composeur de paragraphe Knuth-Plass, césure, justification, lignes solidaires, alignement optique, colonnes, grille de ligne de base, tabulations, filets et trames ; coupures identiques à l'écran et dans le PDF.
- Pages parents, blocs de texte chaînés, styles, tableaux, habillage du texte.

## Pas à pas : gazette de camp en 4 pages
1. Choisir A4 sur l'accueil, puis régler 4 pages ; préparer une page parent avec le bandeau titre et le numéro de page.
2. Créer des styles de paragraphe (Titre, Chapeau, Texte courant).
3. Tracer des blocs de texte, les chaîner, importer le texte des articles (Place) et les photos.
4. Régler l'habillage autour des photos.
5. Exporter en PDF pour l'impression ou l'envoi ; enregistrer le document natif pour le modifier plus tard.

## Formats
- Format natif documenté ; import et export **IDML** ; import **INDD** (via indd-utils).
- Export **PDF** (PDF/X-4, PDF/A-2b), **PNG**, **EPUB**, **.pptx** modifiable.

## Limites
- Projet jeune ; dans le navigateur, pas d'accès aux polices de l'ordinateur.
- Césure française incluse, mais vérification orthographique en anglais seulement.
- Garder une copie des documents importants.

## Problèmes fréquents et solutions
- **Tout est en anglais.** Voir « Mettre l'interface en français ».
- **Mon travail a disparu après un rechargement.** Un document non enregistré n'est pas revenu lors d'un essai : enregistrer souvent (Ctrl+S). Le fichier `.designcraft` arrive dans Téléchargements ; le rouvrir avec Ouvrir.
- **La mise en page bouge à l'ouverture d'un IDML ou d'un INDD.** Les polices d'origine manquent et sont remplacées, donc les lignes ne se coupent plus au même endroit. Vérifier chaque page avant d'exporter.
- **Les fautes ne sont pas signalées.** Pas de correcteur français : faire relire le texte avant de l'importer.
- **L'imprimeur ne lit pas mon fichier.** Ne pas envoyer le `.designcraft` : exporter en PDF.
- **Mon document est au format américain.** Letter est proposé en premier : choisir A4 ou A5.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : il est pratiquement inutilisable sur un petit écran, prendre un ordinateur.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Avec quoi faire la gazette ou le journal du camp ?
- Est-ce le vrai InDesign ? Puis-je ouvrir un fichier IDML ou INDD ?
- Comment exporter en PDF pour l'imprimeur ?
- Quelle différence avec WordCraft ?
- Comment passer InDesign en français ?
- Pourquoi la mise en page change-t-elle quand j'ouvre un fichier ?

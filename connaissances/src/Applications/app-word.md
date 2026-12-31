---
id: app-word
titre: WordCraft, traitement de texte (tuile Word)
theme: Applications
type: application
sources:
  - titre: WordCraft - README.md
    url: https://github.com/storytold/wordcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: WordCraft, Word, traitement de texte, docx, odt, lettre, compte rendu, styles, tableau, table des matières, publipostage, PDF, correction orthographique, suivi des modifications, traitement de texte en ligne, .docx, .doc, .odt, courrier, imprimer, document perdu, souligné en rouge, police
liens: app-excel, app-powerpoint, app-pdf, app-indesign, applications-panorama
resume: WordCraft est le traitement de texte libre présenté dans l'intranet sous la tuile Word. La fiche explique à quoi il sert pour un chef scout, comment l'ouvrir, ses fonctions (styles, tableaux, références, révision, publipostage), les formats qu'il lit et écrit dont .docx et PDF, quelques raccourcis et ses limites. Elle répond aussi aux problèmes courants : mots soulignés en rouge, document perdu, mise en page qui change.
---

## À quoi sert WordCraft
Traitement de texte libre et gratuit (MIT/Apache, équipe ArtCraft / storytold), au fonctionnement familier pour qui connaît Word : ruban, styles, tableaux, suivi des modifications, références, publipostage. Il lit et écrit le **.docx**. Usages scouts : lettre aux parents, programme de camp, compte rendu de réunion, fiche d'inscription, carnet de chants (titres et premiers vers), dossier de camp, étiquettes et enveloppes par publipostage.

## Ouvrir WordCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Word/ (tuile « Word », rubrique Bureautique). C'est WordCraft, pas Microsoft Word.
- Sans compte. L'intranet sert la dernière version publiée, mise à jour automatiquement ; la première ouverture charge l'application (WebAssembly), les suivantes sont rapides.
- Version servie au 23/12/2026 : 0.21.0.
- Les fichiers restent sur l'appareil : Ouvrir choisit un fichier de l'ordinateur ; Enregistrer demande où ranger une copie (Chrome, Edge) ou la télécharge.
- Interface en français quand le navigateur est en français ; sinon Fichier > Options > Langue.
- L'accueil propose un document vierge, une lettre, un CV et d'autres modèles.

## Interface
Ruban : Fichier, Accueil, Insertion, Dessin, Création, Mise en page, Références, Publipostage, Révision, Affichage, Développeur, Citations, Aide. Règle (retraits déplaçables), volet Navigation, volet Styles, recherche de commande. Modes d'affichage : page, web, brouillon, lecture, concentration ; zoom, une ou plusieurs pages, mode sombre.

## Fonctions principales
- **Écriture** : correction automatique, guillemets typographiques, listes automatiques (`* `, `1. `), rechercher/remplacer (expressions régulières), annuler/rétablir.
- **Mise en forme** : polices, tailles, gras/italique/souligné, couleurs, surlignage, reproduire la mise en forme, changer la casse, effacer la mise en forme.
- **Paragraphes** : alignement, retraits, espacements, interligne, tabulations avec points de suite, bordures, trame, lignes solidaires.
- **Styles** : galerie avec aperçu en direct, volet Styles, créer/modifier des styles, jeux de styles, thèmes.
- **Listes** : puces, numérotation, multiniveau.
- **Tableaux** : insertion par grille, fusion/scission, styles, en-têtes répétés, tri, formules, conversion texte ↔ tableau.
- **Pages** : marges, orientation, format, colonnes, sauts, en-têtes et pieds de page, numéros de page, filigrane, bordures, lettrines, césure.
- **Objets** : images (rognage, luminosité, suppression d'arrière-plan…), formes, zones de texte, habillage.
- **Références** : table des matières, notes de bas de page, citations et bibliographie, légendes, renvois, index.
- **Révision** : orthographe et grammaire (pas en français, voir Limites), synonymes, statistiques, commentaires, suivi des modifications (accepter/refuser), comparer, vérificateur d'accessibilité.
- **Publipostage** : depuis un fichier CSV, champs de fusion, bloc d'adresse, aperçu, enveloppes et étiquettes.

## Pas à pas
### Écrire une lettre aux parents et la sortir en PDF
1. Ouvrir la tuile Word, créer un document.
2. Appliquer un style Titre au titre (galerie des styles), écrire le texte.
3. Ajouter un en-tête (logo de l'unité) et un numéro de page si besoin.
4. Enregistrer en .docx, puis exporter en PDF pour l'envoi (Fichier > Exporter), ou imprimer (Fichier > Imprimer).
### Publipostage pour les fiches d'autorisation
1. Préparer la liste des jeunes dans Excel (GridCraft) et l'enregistrer en CSV.
2. Dans WordCraft, Publipostage : choisir le CSV, insérer les champs (nom, prénom…), prévisualiser.
3. Terminer vers un document : une fiche par jeune.

## Formats
- Lit et écrit : **.docx**, .odt, .rtf, .html, .md, .tex (LaTeX), .txt.
- Ouvre les anciens **.doc** (97-2003).
- Exporte en **PDF** (texte sélectionnable, liens, signets) et en images de pages.

## Raccourcis
Ctrl/⌘+B gras (sur le mot sous le curseur), Entrée continue une liste, Tab descend d'un niveau, F4 répète la dernière action, F7 vérifie l'orthographe, F8 étend la sélection ; Ctrl+Z / Ctrl+Y annuler / rétablir.

## Limites
- Version alpha : environ 60 % prêt pour un usage réel selon ses auteurs ; graphiques et SmartArt mal conservés à l'aller-retour, pagination parfois différente de Word.
- **Pas de correcteur en français** : l'application indique elle-même qu'elle ne vérifie pas encore cette langue. Dans le navigateur, seul l'anglais américain est intégré et les packs de langue ne s'installent pas.
- Dans le navigateur : enregistrement automatique seulement après un premier Ctrl+S (« Mes fichiers »), pas de récupération d'un document non enregistré, dictée grisée.
- Garder une copie des documents importants.

## Ce que ChatGDB fait dans Word
- ChatGDB ouvre Word dans son volet et l'utilise comme une personne, avec une souris visible : il voit l'écran (captures avec repères, captures agrandies pour viser précisément), clique, tape au clavier, passe à la ligne avec Entrée.
- Pour mettre en forme, il **sélectionne d'abord** le texte (double-clic sur un mot, triple-clic sur une ligne, clic puis Maj+clic, Maj+flèches, Ctrl+A), puis utilise le ruban ou les raccourcis (Ctrl+B gras, Ctrl+I italique, Ctrl+U souligné).
- Tout le reste passe par le ruban ou la loupe « Rechercher les commandes » en haut à droite.

## Imprimer
Fichier > Imprimer : copies, pages, orientation, plusieurs pages par feuille, adaptation au papier, puis la boîte d'impression de l'ordinateur. On peut aussi enregistrer ces pages en PDF.

## Problèmes fréquents et solutions
- **Tous mes mots sont soulignés en rouge.** Un nouveau document est réglé en anglais des États-Unis. Sélectionner tout (Ctrl+A), puis Révision > Langue > Français : les soulignements anglais disparaissent, mais le français n'est pas corrigé pour autant. Se relire ou passer le texte dans un autre correcteur.
- **Mon document a disparu après un rechargement.** Seul le document enregistré est gardé. Faire Ctrl+S une première fois : il est alors dans « Mes fichiers », et les modifications suivantes s'y enregistrent toutes seules.
- **Je ne retrouve pas mon fichier.** Il est dans « Mes fichiers » (menu de l'intranet, ou bouton en haut de Word). Un fichier enregistré sans être connecté, ou sans réseau, est dans les Téléchargements de l'appareil.
- **Enregistrer crée une copie au lieu de modifier mon fichier.** C'est normal dans le navigateur : reprendre ensuite la copie la plus récente.
- **La mise en page change par rapport à Word.** Le plus souvent, la police manque et une autre la remplace. Dans Chrome ou Edge, la commande « Load System Installed Fonts… » (onglet Accueil, groupe Police) charge les polices de l'ordinateur après autorisation. Pour un envoi, préférer le PDF.
- **Un graphique ou un SmartArt est abîmé.** Limite connue : garder l'original et ne pas l'écraser.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : l'accueil est à peu près utilisable, mais un ordinateur reste conseillé pour écrire.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- Est-ce le vrai Microsoft Word ? Est-ce gratuit ?
- Puis-je ouvrir un .docx reçu par e-mail ? Un vieux .doc ?
- Comment enregistrer mon document et le convertir en PDF ?
- Comment faire un publipostage depuis une liste de jeunes ?
- Le correcteur fonctionne-t-il en français ?
- Pourquoi tout est-il souligné en rouge ?
- J'ai perdu mon document, peut-on le récupérer ?
- Comment imprimer ?

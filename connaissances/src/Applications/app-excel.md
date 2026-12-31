---
id: app-excel
titre: GridCraft, tableur (tuile Excel)
theme: Applications
type: application
sources:
  - titre: GridCraft - README.md
    url: https://github.com/storytold/gridcraft
  - titre: L'intranet - fiche CHATGDB.md, apps.txt et config.js
    url: https://github.com/fsggb/intranet/blob/main/CHATGDB.md
mots_cles: GridCraft, Excel, tableur, xlsx, csv, formules, budget de camp, liste, inscriptions, graphique, tableau croisé dynamique, tri, filtre, tableur en ligne, .xlsx, .xls, .ods, .csv, tableau, calcul, SOMME, SUM, NAME, imprimer, total, virgule, point-virgule
liens: app-word, app-powerpoint, applications-panorama
resume: GridCraft est le tableur libre présenté dans l'intranet sous la tuile Excel. La fiche explique comment l'ouvrir, ouvrir et enregistrer un classeur .xlsx ou .csv, ses fonctions (formules, tableaux, graphiques, filtres, mise en forme conditionnelle), les touches d'accès du ruban et ses limites, avec l'exemple d'un budget de camp. Attention : les formules s'écrivent en anglais (SUM, pas SOMME).
---

## À quoi sert GridCraft
Tableur libre et gratuit (MIT/Apache, équipe ArtCraft / storytold), au fonctionnement familier d'Excel : ruban, barre de formule, zone Nom, onglets de feuilles, poignée de recopie. Format natif **XLSX**. Usages scouts : budget de camp, intendance (menus, quantités, courses), liste des inscrits et cotisations, planning des services, inventaire du matériel de troupe.

## Ouvrir GridCraft
- Dans l'intranet : https://fsggb.github.io/intranet/Excel/ (tuile « Excel », rubrique Bureautique). Ce n'est pas Microsoft Excel.
- Sans compte. **Ouvrir** utilise le sélecteur de fichiers du navigateur (on peut aussi déposer un fichier sur la page) ; **Enregistrer** demande où ranger le fichier (Chrome, Edge) ou le télécharge.
- Interface en français : Accueil, Insertion, Dessin, Mise en page, Formules, Données, Révision, Affichage, Automatiser. **Les formules, elles, s'écrivent en anglais.**
- Version servie au 23/12/2026 : 0.20.0.

## Écrire une formule : noms anglais, virgules et points
- Les noms de fonctions sont en **anglais** : `=SUM(B2:B9)` marche, `=SOMME(B2:B9)` affiche `#NAME?`. Équivalents : SOMME = SUM, MOYENNE = AVERAGE, SI = IF, NB.SI = COUNTIF, SOMME.SI = SUMIF, RECHERCHEV = VLOOKUP, NBVAL = COUNTA, ARRONDI = ROUND.
- Les arguments se séparent par une **virgule** : `=SUM(C1,C2)`. Le point-virgule donne une erreur.
- Les décimales se tapent avec un **point** : `2.5`. « 2,5 » est pris pour du texte et n'est pas additionné.

## Fonctions principales
- Saisie de formules en mode pointage avec références colorées ; plus de 500 fonctions, plus LET, LAMBDA, MAP, REDUCE…, tableaux dynamiques et débordement.
- Format de cellule (langage de formats numériques complet), collage spécial, mise en forme conditionnelle, validation des données, commentaires, liens.
- Tableaux structurés, tri et filtre automatique, remplissage instantané (Flash Fill), plan et sous-totaux.
- Graphiques, images (y compris dans les cellules), graphiques sparkline, tableaux croisés dynamiques, réglages d'impression.

## Pas à pas : un budget de camp
1. Ouvrir la tuile Excel, nouveau classeur.
2. Colonnes : Poste, Quantité, Prix unitaire, Total ; dans Total taper `=` puis cliquer Quantité, `*`, cliquer Prix unitaire, Entrée ; tirer la poignée de recopie vers le bas.
3. En bas, `=SUM(D2:D20)` pour le total (en anglais, pas `SOMME`).
4. Mettre en forme les montants (Format de cellule, monétaire ; choisir l'euro, car le bouton monétaire met des dollars), ajouter un graphique si besoin.
5. Enregistrer en .xlsx. Pour un publipostage dans WordCraft, enregistrer aussi en CSV.

## Formats
- **XLSX** natif (styles, thèmes, formules, tableaux, mises en forme conditionnelles, validation, commentaires, graphiques, images, sparklines, tableaux croisés, impression).
- **CSV** et **TSV** ; enregistrement aussi en JSON, HTML et **PDF** (Fichier > Enregistrer sous, choisir le type).
- Classeur protégé par mot de passe : s'ouvre avec le mot de passe.
- **.xls** (97-2003) : ouvert avec valeurs, formules et formats de nombres (pas encore la mise en forme ni les objets).
- **XLSB** et **ODS** : import des données (valeurs enregistrées au lieu des formules).

## Raccourcis : touches d'accès du ruban
Appuyer et relâcher Alt gauche (Windows/Linux) ou F10, puis taper la séquence :
- `H A L` / `H A C` / `H A R` : aligner à gauche / centrer / à droite ;
- `H V S` (ou `E S`) : collage spécial ; dans cette boîte, T/V/F/C = formats/valeurs/formules/commentaires, E = transposer, Entrée applique, Échap annule ;
- `H O I` (ou `O C A`) : ajuster la largeur des colonnes.
Le navigateur peut réserver Alt/F10 pour ses propres menus.

## Limites
- Dans le navigateur : enregistrement automatique seulement après un premier Ctrl+S (« Mes fichiers »), pas de récupération.
- Alpha : environ 50 % prêt pour un usage réel ; fidélité XLSX sur des fichiers réels, très gros classeurs et graphiques encore perfectibles.
- Les touches d'accès ne couvrent que quelques commandes de l'onglet Accueil.

## Ce que ChatGDB fait dans Excel
- ChatGDB ouvre Excel dans son volet et y travaille réellement, avec une souris visible : il voit l'écran (captures avec repères), clique sur les onglets, menus et cellules, tape au clavier (Tab passe à la cellule de droite, Entrée à la ligne suivante).
- Pour les données, il crée directement le **classeur** (feuilles, lignes, formules comme =SUM(B2:B9), largeurs de colonnes) : Excel l'ouvre et calcule les formules. Il peut ensuite **relire le contenu exact** de toutes les cellules.
- Il passe ensuite par l'interface pour les graphiques, le tableau croisé dynamique (onglet Insertion) et la mise en forme, en vérifiant chaque étape par une capture.
- **Sélection avant mise en forme :** pour mettre en gras, colorer ou aligner, ChatGDB sélectionne d'abord les cellules (clic puis Maj+clic, glisser, en-têtes) et vérifie la sélection sur la capture ; il tape les tableaux avec Tab (cellule suivante) et Entrée (ligne suivante).
- **Mise en forme et outils :** il sélectionne (clic, Maj+clic, glisser, en-têtes de colonne ou de ligne), clique les boutons du ruban (gras, bordures, alignements, formats), choisit les couleurs dans la palette (flèche à côté du pot de peinture pour le fond, du A pour le texte) et change d'onglet (Insertion, Mise en page, Formules, Données…). Pour toute autre commande, il utilise la loupe « Rechercher les commandes » en haut à droite : il tape le nom de la commande, puis Entrée.
- **Le fichier reste dans la conversation :** à la fin de chaque réponse, le classeur est enregistré dans la conversation (carte « Ouvrir » / « Télécharger » sous le message). L'application reste ouverte d'une demande à l'autre sans être rechargée, et si la page est rechargée ou la conversation rouverte plus tard, le dernier classeur est rechargé tout seul. Les modifications faites à la main sont reprises avant la demande suivante.
- Quand ChatGDB a ouvert Excel, « Enregistrer » donne toujours le fichier .xlsx comme d'habitude.

## Imprimer ou faire un PDF
Fichier > Impression : aperçu, feuilles actives, « Ajuster la feuille sur une page », Mise en page. Pour un PDF : Fichier > Enregistrer sous (type PDF) ou Exporter.

## Problèmes fréquents et solutions
- **`#NAME?` s'affiche.** Le nom de la fonction est en français : l'écrire en anglais (`SUM`, `IF`, `AVERAGE`…).
- **Message d'erreur sur un point-virgule.** Remplacer les `;` par des virgules dans la formule.
- **Mon total ignore des nombres.** Ils sont collés à gauche de la cellule : c'est du texte. Les retaper avec un point (`12.50`).
- **Les montants sont en dollars.** Changer le symbole dans Format de cellule.
- **Mon classeur a disparu après un rechargement.** Rien n'est gardé dans le navigateur, et aucun avertissement n'a été constaté. Faire Ctrl+S souvent.
- **Le PDF ou le CSV ne contient pas tout.** Ce sont des copies de la feuille active : garder aussi le .xlsx.
- **Un .xls ou un .ods a perdu sa présentation ou ses formules.** Normal : le .xls garde valeurs et formules, le .ods et le .xlsb seulement les valeurs. Enregistrer ensuite en .xlsx.
- **Sur téléphone.** Testée sur un écran de téléphone simulé, l'application s'ouvre mais garde son interface d'ordinateur : elle est à peu près utilisable pour consulter, un ordinateur est conseillé pour saisir.
- **Pas de réseau.** Avant de partir, télécharger l'application dans Mon compte > Hors ligne.

## Questions auxquelles la fiche répond
- ChatGDB peut-il mettre en forme et colorer un tableur ? Où est conservé le fichier qu'il a fait ?
- ChatGDB peut-il remplir un tableur Excel et faire un tableau croisé ?
- Est-ce le vrai Excel ? Puis-je ouvrir un .xlsx ou un .csv ?
- Comment enregistrer mon classeur ?
- Comment faire un budget de camp avec des totaux automatiques ?
- Peut-on faire des graphiques et des tableaux croisés dynamiques ?
- Comment ouvrir un ancien fichier .xls ou un .ods ?
- Pourquoi `=SOMME` affiche-t-il `#NAME?` ?
- Pourquoi mes nombres à virgule ne s'additionnent-ils pas ?
- Comment imprimer un tableau ou en faire un PDF ?

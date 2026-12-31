---
id: app-cadcraft
titre: CADCraft, dessin technique 2D (tuile AutoCAD)
theme: Applications
type: application
sources:
  - titre: CADCraft - README.md
    url: https://github.com/storytold/cadcraft
  - titre: CADCraft - docs/localization.md
    url: https://github.com/storytold/cadcraft/blob/main/docs/localization.md
  - titre: ScoutDraft - fiche CHATGDB.md
    url: https://github.com/fsggb/ScoutDraft/blob/main/CHATGDB.md
mots_cles: CADCraft, CAD Craft, AutoCAD, Auto CAD, Autocad, ScoutDraft, Scout Draft, DAO, dessin technique, plan, ligne de commande, calques, cotation, hachures, blocs, DXF, DWG, PDF, accrochage, plan de camp
liens: app-solidcraft, app-scoutmap, applications-panorama
resume: CADCraft (ScoutDraft) est un logiciel libre de dessin technique 2D, ouvert par la tuile « AutoCAD » de l'intranet. La fiche décrit l'interface en français, la ligne de commande, les commandes, un plan de camp coté, l'export PDF, les fichiers DXF, ce qui manque dans le navigateur et les problèmes fréquents.
---

## À quoi sert CADCraft
Application libre (MIT/Apache, équipe ArtCraft / storytold) de **dessin technique 2D** écrite en Rust, qui suit le fonctionnement d'AutoCAD : ligne de commande, accrochages aux objets, calques, cotes, hachures, blocs, fichiers DXF. Pour des scouts : plan coté d'un terrain de camp ou d'un local, plan d'implantation des coins de patrouille, plan d'une construction avec cotes précises, schéma à l'échelle à imprimer.
Statut : développement précoce (alpha), rapide.

## Ouvrir CADCraft (tuile AutoCAD)
- Adresse : https://fsggb.github.io/ScoutDraft/?lang=fr
- Dans l'intranet : page Outils, tuile « AutoCAD », visible une fois connecté. L'application elle-même ne demande pas de compte.
- Ce n'est **pas** le logiciel AutoCAD du commerce, mais CADCraft, un logiciel libre qui en reprend les habitudes. La page s'appelle ScoutDraft.
- Langue : Édition › **Langue de l'interface**. Le choix est gardé dans le navigateur.

## Interface
- **Menus** : Fichier, Édition, Vue, Insertion, Format, Outils, Dessin, Cotation, Modifier, Fenêtre, Aide.
- **Ensembles d'outils** à gauche : dessin, hachures, blocs, modification, texte, cotation, repères.
- **Calques** et **Propriétés** à droite.
- **Ligne de commande** en bas (« Tapez une commande ») : invites, options cliquables, historique.
- **Barre d'état** : onglets **Modèle**, Layout1, Layout2 (présentations à imprimer), grille, accrochages.
- Molette = zoom ; bouton du milieu = déplacement.
L'interface est en français, mais quelques libellés restent en anglais. Les commandes se tapent en anglais.

## Utiliser la ligne de commande
- Taper une commande (ou son alias, par exemple `L` pour LINE) puis Entrée ; répondre aux invites.
- Coordonnées : `x,y` absolues, `@dx,dy` relatives, `@d<a` polaires (distance et angle), `#x,y` ; saisie directe de distance (montrer la direction et taper la longueur).
- Entrée, Espace ou clic droit répète la dernière commande. Commandes transparentes, scripts de type `.scr`.
Exemple : `line 0,0 @10,0 @0,5 c` (triangle fermé), `circle 5,2 1`, `offset 0.25` puis choisir l'objet et le côté, `zoom e` (zoom étendu).

## Commandes disponibles
- **Dessin** : LINE, PLINE (arcs, épaisseurs), CIRCLE (centre/rayon/diamètre, 2P, 3P), ARC, RECTANG (congé/chanfrein), POLYGON, ELLIPSE, SPLINE, POINT, XLINE, RAY, DONUT, TEXT, MTEXT.
- **Modification** : ERASE, MOVE, COPY, ROTATE, SCALE, MIRROR, STRETCH, OFFSET, TRIM, EXTEND, FILLET, CHAMFER, BREAK, JOIN, EXPLODE, ARRAY rectangulaire/polaire, ordre d'affichage, OVERKILL.
- **Précision** : accrochages (extrémité, milieu, centre, nœud, quadrant, intersection, insertion, perpendiculaire, tangente, proche), repérage polaire, ortho, grille.
- **Calques et propriétés** : gestionnaire des calques (activé/désactivé, gelé, verrouillé, tracé, couleur, type de ligne), outils d'isolement ; palette Propriétés par objet ; types et épaisseurs de ligne, couleurs.
- **Annotation** : toutes les commandes DIM* avec styles de cotes, cotes associatives, MLEADER, TABLE, polices TrueType, police filaire propre.
- **Hachures et blocs** : hachures par point intérieur avec îlots, motifs, aplats et dégradés ; BLOCK/INSERT, attributs, blocs imbriqués.
- **Présentations et impression** : espace papier, fenêtres à l'échelle, mises en page, PLOT et EXPORTPDF.
- **Paramétrique** : contraintes géométriques et dimensionnelles, AUTOCONSTRAIN, PARAMETERS avec expressions.
- **Poignées** : poignée chaude puis Espace pour passer entre étirer, déplacer, rotation, échelle, miroir.

## Pas à pas : plan coté d'un terrain de camp
1. Créer un calque par type d'élément (limites, tentes, feux, cotes) dans la palette Calques.
2. Dessiner le contour : `PLINE`, puis points en `@dx,dy` (une unité = 1 m par exemple), `c` pour fermer.
3. Placer les tentes avec `RECTANG` et `COPY` ou `ARRAY`.
4. Coter avec les commandes DIM (cote linéaire, alignée…), ajouter des textes (`TEXT`/`MTEXT`) et hachurer les zones (`HATCH`).
5. Créer une présentation (espace papier) avec une fenêtre à l'échelle, puis Fichier › « Exporter en PDF… » (ou `EXPORTPDF`) : le PDF se télécharge.
6. Enregistrer (`Ctrl+S`) en DXF, souvent.

### Dessiner au clavier, sans erreur (vérifié le 31/12/2026)
Cliquer une fois dans le dessin, puis taper chaque ligne suivie de Entrée. Travailler en mètres : les cotes sont lisibles tout de suite.
- Après le premier point, mettre `#` devant les coordonnées : `#2,1` est une position, `2,1` est un déplacement.
- Rectangle de 2 m sur 1 m : `RECTANG`, `0,0`, `#2,1`.
- Cote du bas : `DIMALIGNED`, `0,0`, `#2,0`, `#1,-0.4`. Cote de droite : `DIMALIGNED`, `2,0`, `#2,1`, `#2.4,0.5`.
- Deux chiffres après la virgule : `DIMDEC`, `2`. Titre : `TEXT`, position, hauteur `0.15`, angle `0`, texte, puis Entrée seule.
- Tout voir : `ZOOM`, `E`. Tout effacer : `ERASE`, `ALL`, puis Entrée seule.

## Fichiers
- **DXF** : lecture R12 à 2018 (ASCII et binaire), écriture R2000, avec styles de cotes, tableaux, contraintes.
- **DWG** : **pas dans le navigateur**, ni à l'ouverture ni à l'enregistrement. La version de l'intranet travaille en DXF.
- **Export** : PDF (tracé), SVG, PNG.
- Les entités que CADCraft ne modélise pas encore ne sont pas conservées à l'enregistrement.

## Raccourcis
Les alias de commandes classiques (`L` ligne, etc.) se tapent dans la ligne de commande ; Entrée, Espace ou clic droit répète la commande ; Espace sur une poignée chaude change de mode.

## Problèmes fréquents et solutions
| Problème | Solution |
|---|---|
| « DWG files can't be opened in the web build yet » | Demander le plan en **DXF**, ou le convertir avec le logiciel d'origine, puis l'ouvrir. |
| J'ai perdu mon dessin en fermant l'onglet | Il n'y a **pas d'enregistrement automatique** dans le navigateur. Enregistrer souvent avec `Ctrl+S`. |
| Où est mon fichier ? | Les fichiers enregistrés et les PDF se téléchargent dans le dossier Téléchargements. |
| Une commande tapée en français ne marche pas | Taper le nom anglais ou l'alias : `LINE` ou `L`, `CIRCLE`, `MOVE`. |
| Une commande reste active | `Échap` l'annule. |
| L'interface est en anglais | Édition › Langue de l'interface › Français, ou ouvrir l'adresse avec `?lang=fr`. |
| Des textes changent d'aspect dans un DXF reçu | Les polices SHX et celles de l'ordinateur ne sont pas lues ; une police de remplacement est utilisée. |
| Des objets manquent après enregistrement | CADCraft ne garde pas les objets qu'il ne connaît pas : conserver le fichier d'origine. |

## Limites
- Alpha : parité partielle avec AutoCAD ; vérifier les fichiers importants.
- Polices SHX non lues (remplacées par la police filaire de CADCraft) ; dans le navigateur, pas de polices système.
- La 3D est à peine commencée : pour la 3D, utiliser SolidCraft.

## Questions auxquelles la fiche répond
- La tuile « AutoCAD » est-elle le vrai AutoCAD ?
- Comment dessiner une ligne d'une longueur précise ? Que veut dire `@10<45` ?
- Comment faire un plan coté du terrain de camp et l'imprimer en PDF ?
- Peut-on ouvrir un fichier DWG ou DXF dans l'intranet ?
- Comment mettre l'interface en français ?

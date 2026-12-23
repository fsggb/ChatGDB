---
id: app-soleadworks
titre: SoLeadWorks, conception 3D pour le froissartage (ancien nom CathIA)
theme: Applications
type: application
sources:
  - titre: SoLeadWorks - README.md
    url: https://github.com/fsggb/SoLeadWorks
  - titre: SoLeadWorks - src/core.js (commandes pilotables)
    url: https://github.com/fsggb/SoLeadWorks/blob/main/src/core.js
  - titre: SoLeadWorks - l'application, vérifiée à l'écran le 23/12/2026
    url: https://fsggb.github.io/SoLeadWorks/
mots_cles: SoLeadWorks, Solidworks scout, CathIA, Katia, Catia, Cathia, So Lead Works, solid works froissartage, ScoutCraft, froissartage, 3D, perche, traverse, tenon, mortaise, mi-bois, queue d'aronde, cheville, brêlage, claies, filet, plateau, stabilité, mise en plan, nomenclature, liste de matériel, meuble de camp, établi, table, banc, étagère, vaisselier
liens: app-cathia, app-scouthub, applications-panorama, app-solidcraft
resume: SoLeadWorks (ancien nom CathIA) est l'application de la FSGGB pour concevoir en 3D des meubles de camp en bois rond. La fiche explique où l'ouvrir, son interface, les meubles de référence, les assemblages, la stabilité, le plan coté et la liste de bois, l'enregistrement, les problèmes fréquents et les commandes que ChatGDB peut exécuter.
---

## À quoi sert SoLeadWorks
SoLeadWorks sert à concevoir en 3D les **constructions de froissartage** en bois rond (perches) : tables, bancs, établis, fauteuils, étagères, tables de prépa, vaisseliers. On dessine le meuble avant le camp, on vérifie qu'il tient, on sort le plan coté et la **liste du bois à couper**, puis on suit le montage pas à pas.

## CathIA et SoLeadWorks : la même application
**CathIA s'appelle maintenant SoLeadWorks** : même application, nouveau nom et nouvelle adresse. L'ancienne adresse de CathIA ne répond plus. Les fichiers CathIA (`.cathia.html`) s'ouvrent toujours.
Un essai plus ancien, ScoutCraft, a aussi porté le nom SoLeadWorks. Il n'est plus proposé dans l'intranet ; ses rubans « Scout » et ses fichiers `.sc` ne concernent pas l'application actuelle.
À ne pas confondre avec la tuile « SolidWorks », qui ouvre SolidCraft (pièces mécaniques, impression 3D).

## Ouvrir SoLeadWorks
- Adresse : https://fsggb.github.io/SoLeadWorks/
- Dans l'intranet : page Outils, tuile « SoLeadWorks » (« Conception 3D pour le froissartage »). Il faut être connecté à l'intranet pour voir cette tuile.
- L'application elle-même s'utilise **sans compte**. Un compte sert seulement à enregistrer dans Google Drive.
- Un ordinateur est plus confortable qu'un téléphone pour dessiner.

## Se repérer dans l'interface
- **En-tête** : annuler, rétablir, historique, messages récents (cloche), bouton **Simple / Expert**, réglages, connexion.
- **Rail à gauche** : Accueil, **Meubles** (meubles de référence), **Communauté**, Aide.
- **Atelier** (à gauche des onglets) : passe du **Modèle 3D** à la **Mise en plan**. En mode expert s'ajoutent Esquisse et Nomenclature.
- **Onglets du modèle 3D** : Fichier, **Construire**, **Contrôle**, Affichage, Aide. En mode expert : Formes et Esquisse en plus.
- **À gauche** : la liste des objets et leurs propriétés, avec le bouton « Montage pas à pas ». **En bas** : un onglet « Modèle 3D » et un par page de plan.
- Unités : **centimètres** (millimètres au choix dans Réglages).
- Un bouton indisponible dit pourquoi, par exemple « Sélectionnez d'abord une seule pièce de bois ».

## Que trouve-t-on dans l'onglet Construire
- **Pièces** : Traverse, Personnaliser le meuble.
- **Édition** : Dupliquer, Répétition…, Poser au sol, Supprimer.
- **Façonner** : Fendre en planches, Quart de bois, Couper, Pointe.
- **Assemblages** : Tenon, Mi-bois, Queue d'aronde, Chevilles, Équerre, Brêlage (dernier recours).
- **Parois et décor** : Plateau, claies, filet ; PH (cordes).
- **En mode expert seulement** : Grouper, Dégrouper, Sortir du groupe, Détacher, Rattacher, et les booléens (Union, A − B, Intersection).

## Partir d'un meuble de référence
1. Cliquer **Meubles** dans le rail, ou « Partir d'un meuble de référence » à l'accueil.
2. Choisir un meuble : table de prépa, table de prépa avec étagère, table à pieds en X, étagère, vaisselier, banc court, banc à dossier, banc à dossier (diagonales), fauteuil carré, établi de camp. Chaque fiche donne un niveau de difficulté.
3. Cliquer le meuble pour l'ouvrir tel quel, ou **Personnaliser…** pour régler dimensions, plateaux et assemblages.
Plus tard, sélectionner le meuble puis Construire › **Personnaliser le meuble** rouvre ces réglages et remplace le meuble au même endroit.

## Choisir plateau, claies ou filet, étagère par étagère
- Dans la fenêtre de réglage, choisir l'étagère dans la liste ou cliquer sa pastille dorée dans l'aperçu 3D, puis **Plateau**, **Filet** ou **Rien**.
- Types de plateau : claies droites, claies tressées, planches fendues. Mailles du filet : losange, triangles, carrés.
- « Appliquer à toutes les étagères » recopie le choix partout.
- Ce réglage existe pour l'étagère, la table de prépa et la table de prépa avec étagère.
- Table de prépa simple : de 0 à 3 plateaux sous le plan de travail.
- Hors d'un meuble de référence : sélectionner deux traverses parallèles, puis Construire › Plateau, claies, filet.

## Construire et assembler ses propres pièces
1. Construire › **Traverse** ; régler diamètre et longueur à gauche ou en cliquant les cotes orange.
2. Déplacer avec les flèches droites, tourner avec les petites flèches courbes.
3. Ajouter une deuxième traverse ; sélectionner les deux (Ctrl + clic).
4. Construire › **Mi-bois**, **Tenon** ou autre assemblage. Une fenêtre montre l'aperçu 3D, un schéma et ce que l'assemblage bloque. Valider.
5. Une pièce peut porter plusieurs assemblages ; chacun se modifie (✎) ou se supprime sans toucher aux autres. Les pièces assemblées se déplacent ensemble.
Règle du tiers : une mortaise ne dépasse pas le tiers du diamètre de la pièce.

## Vérifier que le meuble tient (stabilité)
Contrôle › **Stabilité** dit si la structure est rigide ou s'il reste un mouvement, et sélectionne la pièce mobile. Contrôle › **Collisions** liste les pièces qui se traversent.
| Assemblage | Degrés bloqués | Reste libre |
|---|---|---|
| Tenon rond | 4 | rotation autour du tenon, retrait |
| Tenon plat | 5 | retrait du tenon |
| Queue d'aronde | 5 | glissement dans l'entaille |
| Mi-bois | 5 | décollement des pièces (choisir « chevillé ») |
| Mi-bois chevillé | 6 | rien |
| Cheville | 5 | rotation autour de la cheville |
| Brêlage | 5 | rotation d'une perche sur l'autre (d'où le triangle) |
Pour supprimer un mouvement : cheviller le mi-bois, ajouter une cheville au tenon rond, ou trianguler (équerre, diagonale). Le brêlage seul laisse tourner : c'est un dernier recours.

## Faire le plan coté et la liste du bois
1. Atelier › **Mise en plan** (ou l'onglet « + Mise en plan » en bas).
2. **Disposition auto** place les vues ; « Feuilles auto (installation + détails) » crée une feuille d'ensemble et des feuilles de détail.
3. **Cote (auto)** : un clic sur une arête donne sa longueur, un second clic place la cote.
4. **Nomenclature** affiche la liste des pièces (quantité, diamètre, longueur) et, au choix, celle des assemblages. Elle se déplace et se redimensionne.
5. Cliquer un texte du cartouche pour l'écrire directement. Le format bascule entre A3 et A4.
6. **Exporter…** ou **Imprimer**.
Un clic sélectionne une vue ou un tableau ; les poignées redimensionnent, la poignée ronde tourne. Maj + clic en sélectionne plusieurs, Ctrl + G les groupe.

## Enregistrer et retrouver son projet
- **Dans le navigateur** : chaque modification est gardée toute seule, sur cet appareil seulement. Ce n'est pas une sauvegarde.
- **Fichier sur l'appareil** : Fichier › Enregistrer › « Enregistrer le fichier » télécharge un `.slw.html` dans Téléchargements. Ce fichier contient le modèle et s'ouvre aussi dans un navigateur. Le format `.json` est également proposé.
- **Google Drive** : Fichier › Enregistrer › « Se connecter et enregistrer ». L'envoi n'est jamais automatique. L'application n'accède qu'aux fichiers qu'elle a créés.
- **Rouvrir** : Fichier › Ouvrir (projet du navigateur, fichier `.slw.html`, `.json` ou plan `.svg`, ou projets Drive).
- **Exporter** : Fichier › Exporter et imprimer (image PNG, plan PDF ou SVG, liste de matériel).

## Communauté : partager un meuble
Fichier › **Partager** : remplir la fiche (nom, description, difficulté) ; deux fichiers sont téléchargés, à déposer sur GitHub. L'équipe les relit puis les publie. Rien n'est envoyé sans action de votre part, et seul le modèle ouvert est concerné. Au 23 décembre 2026, aucune réalisation n'est encore publiée.

## Problèmes fréquents et solutions
| Problème | Solution |
|---|---|
| L'adresse ou le favori CathIA donne « Page introuvable » | L'application a changé de nom : ouvrir https://fsggb.github.io/SoLeadWorks/ et refaire le favori. |
| Je ne vois pas la tuile SoLeadWorks dans l'intranet | Se connecter : un invité ne voit que les outils publics. L'adresse directe marche sans compte. |
| Mon projet a disparu | Il était gardé dans le navigateur d'un seul appareil. Reprendre cet appareil et ce navigateur, ou rouvrir le fichier `.slw.html` ou le projet Drive. Enregistrer un fichier avant de changer d'appareil. |
| « Sélectionnez d'abord deux supports parallèles » | Choisir deux traverses parallèles (clic, puis Ctrl + clic) avant Plateau, claies, filet. |
| « Sélectionnez un meuble créé à partir d'un meuble de référence » | « Personnaliser le meuble » ne marche que sur un meuble de la bibliothèque, sélectionné dans la liste. |
| Je ne trouve pas Grouper, Formes, Esquisse ou les booléens | Cliquer **Simple** dans l'en-tête pour passer en mode **Expert**. |
| « La fenêtre Google a été bloquée » | Autoriser les fenêtres pop-up pour le site, puis recommencer. |
| « L'accès à Drive n'a pas été accordé » | Recommencer et cocher la case d'accès aux fichiers de l'application dans la fenêtre Google. |
| Une pièce refuse de bouger seule | Elle est liée par un assemblage. En mode expert, « Détacher (déplacer seule) ». |
| « Ouvrez d'abord le modèle 3D, puis ce plan » | Un plan `.svg` s'applique au modèle ouvert : ouvrir d'abord le fichier du modèle. |
| La bibliothèque ne se charge pas | Vérifier la connexion, puis « Actualiser ». |

## Raccourcis clavier
`Ctrl+Z` annuler, `Ctrl+Y` rétablir, `Ctrl+D` dupliquer, `Suppr` supprimer, `Ctrl+S` enregistrer, `F2` renommer, `Échap` annuler l'action, `Ctrl+G` grouper, `Ctrl+Maj+G` dégrouper. Double-clic dans la liste : renommer ; dans la 3D : ouvrir l'assemblage.

## Piloter SoLeadWorks depuis ChatGDB
- Ouvrir l'application, puis `api_commandes` (liste), `api_inspecter` (état du projet), `api_executer` (une commande), `api_lot` (plusieurs), `api_requete` avec `render.capture` (image de la vue 3D). Dans la page, l'objet s'appelle toujours `window.cathia`.
- Repère : X et Y horizontaux, **Z vers le haut**, longueurs **en mm**, angles en degrés. Une traverse se définit par ses extrémités `de` et `vers`.
- Une commande refusée ne change rien ; une commande réussie est une seule étape d'historique (`edition.annuler` la défait). Un lot peut être atomique (`engine.batch` avec `atomique: true`).
- Méthode : inspecter, agir, inspecter, puis `controle.collisions`, `controle.stabilite`, `controle.materiel`, et proposer `plan.disposition_auto`.
- Un meuble courant se construit en une commande : `modele.creer` ; ses réglages sont donnés par `modele.lister`.

## Commandes de pilotage pour ChatGDB (liste)

### Projet
- `projet.resume` : Titre, nombre de pièces, encombrement, collisions et liste du matériel. Paramètres : limite.
- `projet.nouveau` : Efface le projet en cours (annulable avec edition.annuler).
- `projet.charger` : Remplace le projet par des données SoLeadWorks (objet obtenu avec projet.exporter). Paramètres : donnees*.
- `projet.exporter` : Renvoie les données complètes du projet, à ranger ou à recharger plus tard.
- `projet.informations` : Titre, dessinateur, référence et échelle du cartouche. Paramètres : titre, designation, reference, echelle.
- `projet.parametres` : Unité d’affichage, pas de déplacement et de rotation, aimant. Paramètres : unite (cm|mm), pas_deplacement_mm (1|5|10|50|100), pas_rotation_deg (1|5|15|45|90), aimant.

### Pièces
- `piece.lister` : Liste détaillée des pièces (id, nom, dimensions, position, assemblage, opérations). Paramètres : limite.
- `piece.ajouter_traverse` : Ajoute un bois rond droit entre deux points. Renvoie son identifiant. Paramètres : nom, diametre*, de*, vers*, couleur.
- `piece.ajouter_bloc` : Ajoute une forme de base : équarri (box), cylindre, tube, sphère, cône, tube carré, cornière, profilé U, poutre I. Paramètres : forme* (box|cyl|tube|sph|cone|tcar|corn|U|I), dimensions, nom, position, couleur.
- `piece.formes` : Liste des formes de base et de leurs dimensions (en mm).
- `piece.ajouter_courbe` : Tube lissé qui passe par des points ; une gaule conique est possible. Avertit si le rayon de courbure est trop faible. Paramètres : nom, points*, diametre_debut*, diametre_fin.
- `piece.modifier` : Change le nom, les dimensions (diamètre, longueur ou toute dimension de la forme) ou les extrémités d’une traverse. Paramètres : piece*, nom, diametre, longueur, de, vers, dimensions, couleur.
- `piece.deplacer` : Déplace (dx, dy, dz) ou place (x, y, z) une ou plusieurs pièces, avec leurs pièces assemblées. Paramètres : pieces*, dx, dy, dz, x, y, z.
- `piece.tourner` : Fixe l’orientation (degrés) d’une pièce : rotation autour de X, Y, Z. Paramètres : piece*, rx, ry, rz.
- `piece.supprimer` : Supprime une ou plusieurs pièces (annulable). Paramètres : pieces*.
- `piece.dupliquer` : Copie des pièces (avec leurs opérations). Paramètres : pieces*, decalage.
- `piece.poser_au_sol` : Descend la sélection pour que sa face basse touche le sol. Paramètres : pieces*.

### Assemblages
- `assemblage.creer` : Tenon-mortaise, mi-bois, queue d’aronde ou chevilles entre deux pièces qui se touchent. Pour un tenon, « a » porte le tenon et « b » reçoit la mortaise. Paramètres : type* (hache|scie|plat|platscie|mibois|aronde1|aronde2|cheville), a*, b*, diametre, profondeur_pct, mortaise (thru|blind).
- `assemblage.serie` : Répète une pièce en ligne (pas en mm) ou en cercle (angle en degrés). « nombre » compte l’original. Paramètres : piece*, type* (lineaire|circulaire), nombre*, direction (X|Y|Z), pas, inverser, axe (X|Y|Z), angle, centre.
- `assemblage.clayonner` : Claies tressées sous et sur au moins 2 supports parallèles (diamètre de 8 à 20 mm). Paramètres : supports*, diametre*, pas, debut, longueur, cavaliers.
- `assemblage.grouper` : Range des pièces dans un assemblage nommé de l’arborescence. Paramètres : pieces*, nom.
- `assemblage.degrouper` : Défait un assemblage de l’arborescence (les pièces restent). Paramètres : assemblage*.

### Modèles
- `modele.lister` : Meubles prêts à régler et à construire (établi, banc, table, étagère…), avec leurs réglages.
- `modele.creer` : Construit un meuble complet avec ses assemblages. Réglages : voir modele.lister. Paramètres : modele* (etabli|banc|fauteuil|bancdos|bancdiag|table|prepa|cuisine|etagere|vaisselier), reglages. Réglages utiles : étagère `nb` (2 à 6), `ty` et `haut` (droit|tresse|fendu|filet) ; table de prépa `dessous` (filet|droit|tresse|fendu|non) ; table de prépa avec étagère `nb` (étagères au-dessus du plan, 1 à 4), `etage` (droit|tresse|fendu|filet), `dessous` (filet|droit|fendu|non), `cote` (droite|gauche).

### Sélection
- `selection.definir` : Sélectionne des pièces (liste vide : tout désélectionner). Paramètres : pieces.
- `selection.tout` : Sélectionne toutes les pièces.

### Vue
- `vue.orienter` : Vue isométrique, de face, de dessus… Paramètres : vue* (iso|front|back|right|left|top|bottom).
- `vue.cadrer` : Ajuste la caméra pour voir tout le projet.
- `vue.projection` : Change le type de caméra. Paramètres : mode* (perspective|orthogonale).
- `vue.cotes` : Montre ou cache les cotes orange dans la vue 3D. Paramètres : afficher*.
- `espace.aller` : Ouvre l’accueil, le modèle 3D, la mise en plan, la nomenclature ou une bibliothèque. Paramètres : espace* (accueil|modele|plan|nomenclature|bibliotheque|partages).

### Édition
- `edition.annuler` : Annule la dernière modification.
- `edition.retablir` : Rétablit la modification annulée.

### Contrôle
- `controle.collisions` : Liste les pièces qui se traversent.
- `controle.materiel` : Quantités de bois rond, assemblages, corde, clous cavaliers, et lignes de la liste.
- `controle.stabilite` : Analyse la mobilité du montage (degrés de liberté des assemblages).

### Plan
- `plan.disposition_auto` : Crée la mise en plan avec les vues du modèle, disposées automatiquement.
- `plan.feuilles_auto` : Crée une feuille d’installation et des feuilles de détail par pièce.

### Export
- `export.fichier` : Déclenche le téléchargement d’un fichier : plan en PDF/SVG/PNG, vue 3D en PNG/PDF, matériel en CSV, projet en .json ou .html. Paramètres : format* (plan_pdf|plan_svg|plan_png|vue3d_png|vue3d_pdf|materiel_csv|projet_json|projet_html).

## Limites
- Les meubles de référence couvrent les meubles courants ; le reste se construit pièce par pièce.
- L'enregistrement dans Drive demande un compte Google et une autorisation.
- La liaison avec la communauté passe par GitHub : pas d'envoi direct depuis l'application.

## Questions auxquelles la fiche répond
- Où est passé CathIA ? Quelle différence avec SoLeadWorks ?
- Comment dessiner une table de camp en froissartage ?
- Comment faire un tenon, un mi-bois ou un brêlage entre deux perches ?
- Comment savoir si mon meuble tient ?
- Comment obtenir le plan coté et la liste des perches à couper ?
- Où est enregistré mon projet ?

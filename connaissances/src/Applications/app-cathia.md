---
id: app-cathia
titre: SoLeadWorks (CathIA), conception 3D pour le froissartage
theme: Applications
type: application
sources:
  - titre: CathIA - fiche CHATGDB.md et README.md
    url: https://github.com/fsggb/CathIA
  - titre: CathIA - src/core.js (commandes pilotables)
    url: https://github.com/fsggb/CathIA/blob/main/src/core.js
  - titre: CathIA - tuto-video-stabilite.md
    url: https://github.com/fsggb/CathIA/blob/main/tuto-video-stabilite.md
mots_cles: CathIA, froissartage, 3D, perche, traverse, tenon, mortaise, mi-bois, queue d'aronde, cheville, brêlage, claies, filet, plateau, stabilité, mise en plan, nomenclature, liste de matériel, meuble de camp, établi, table
liens: app-soleadworks, app-scouthub, applications-panorama, app-solidcraft
resume: CathIA est l'application web de conception 3D de la FSGGB pour le froissartage, les constructions de camp en bois rond. La fiche explique son interface (menus, rail, barre d'outils), les commandes que ChatGDB peut exécuter, comment créer des traverses, les façonner, les assembler (tenon, mi-bois, queue d'aronde, chevilles, brêlage), vérifier la stabilité, partir d'un modèle, faire la mise en plan cotée et la liste de matériel, et où sont enregistrés les projets.
---

## À quoi sert CathIA (SoLeadWorks)
CathIA (rubrique « Conception et CAO » de ScoutHub, tuile mise en avant) sert à concevoir en 3D les **constructions de froissartage** : tables, bancs, établis, fauteuils, étagères, tables de prépa avec colonne d’étagères, vaisseliers… en bois rond (perches). Pour une patrouille : dessiner le meuble avant le camp, vérifier qu'il tient, sortir le plan coté et la **liste de matériel** (perches, longueurs, diamètres), puis suivre le montage pas à pas.

## Ouvrir CathIA
- Adresse : https://fsggb.github.io/CathIA/ (dossier du dépôt CathIA, publié par GitHub Pages ; l'ancienne version Apps Script n'est plus utilisée). Nom affiché : **SoLeadWorks** (ancien nom : CathIA) ; à ne pas confondre avec l'ancien outil SoLeadWorks (ScoutCraft, /SoLeadWorks/), qui est une autre application.
- Utilisable sans compte ; l'enregistrement dans Google Drive demande la connexion Google (fenêtre Google, accès limité aux seuls fichiers créés par l'application).

## Interface
- **En-tête** marine : logo, titre du projet (modifiable), enregistrement automatique, annuler / rétablir, historique, messages récents (cloche), bascule **Simple / Expert**, réglages, compte Google.
- **Rail à gauche** (barre du bas sur téléphone) : **Accueil**, **Modèle 3D**, **Plan** (mise en plan), **Nomenclature** (mode expert), **Modèles** (références) et **Communauté** (modèles partagés), **Aide**.
- **Barre d'outils** sous l'en-tête, propre à l'espace : dans Modèle 3D, un seul onglet **Construire** (pièces, façonnage, assemblages dont l'équerre, parois, contrôle) ; **Formes** et **Esquisse** en mode expert.
- **Panneau latéral** à gauche (liste des pièces, groupes, réglages de la pièce sélectionnée) et **vue 3D** ; les dimensions se règlent à gauche ou en cliquant sur les cotes orange.
- Un bouton indisponible explique pourquoi (par exemple « Sélectionnez d'abord une seule pièce de bois »). Les simples indications s'affichent dans une bulle discrète au bas de l'écran ; seuls les succès, avertissements et erreurs ouvrent une carte (en haut à droite), l'historique est dans la cloche.
- Unités : **centimètres** (millimètres au choix dans Réglages).

Contenu de la barre d'outils :
- **Onglet Fichier** : Nouveau, Ouvrir, Enregistrer (fichier sur l'appareil), Enregistrer en .json, **Enregistrer dans Drive**, **Proposer à la communauté**, Exporter…, Imprimer le plan, Meubles de référence, Communauté, Accueil.
- **Créer** : Traverse ; Meubles de référence, Communauté ; Équerre (renfort) ; Plateau, claies, filet ; PH (cordes, décoratif). Autres onglets : **Édition** (annuler, dupliquer, grouper, collisions, aimant…), **Affichage** (vues isométrique, face, dessus, droite, cadrer ; orthogonale, cotes 3D, grille, transparence ; mode expert), **Aide**.
- **Construire** (suite de l'onglet) : Façonner (Fendre en planches, Quart de bois, Couper, Pointe) ; Assemblages (Tenon, Mi-bois, Queue d'aronde, Chevilles, Brêlage « dernier recours ») ; Contrôle (Stabilité) ; Booléens en mode expert (Union, A − B, Intersection).
- **Plan** (méthode inspirée de FreeCAD TechDraw, dans l'ordre) : **1 · Feuille** (nouvelle page, format et cartouche) ; **2 · Vues** (ajouter une vue, disposition auto, feuilles auto installation + détails, vue de détail, capture 3D) ; **3 · Cotes** (sélection, **Cote (auto)** : un clic sur une arête donne sa longueur, deux points donnent horizontale / verticale / alignée selon la direction, puis un clic place la cote ; horizontale, verticale, alignée, angle, diamètre) ; **4 · Annotations** (texte, image, nomenclature) ; **5 · Affichage et sortie** (traits cachés, axes, exporter, imprimer). Molette : zoom régulier (on ne peut pas dézoomer au-delà de la feuille entière) ; aucun élément ne peut sortir de la feuille.
- **Expert** : Formes (bloc, cylindre, tube rond, tube carré, cornière, sphère, cône…), Esquisse (polyligne, rectangle, cercle, contraintes, extrusion, révolution, congé, chanfrein), Nomenclature.

## Communauté
Les modèles de la communauté sont des fichiers du dépôt GitHub CathIA, dossier `library/communaute/` (un modèle = `nom.cathia.html` + `nom.fiche.json`, ou un sous-dossier). Pour proposer un modèle : Fichier > Proposer à la communauté, puis déposer les deux fichiers téléchargés dans ce dossier du dépôt ; l'équipe valide, et le site recalcule l'index à la publication. Les modèles « vérifiés » sont dans `library/verifies/`.

## Pas à pas
### Construire un assemblage simple
1. Créer > **Traverse** (bois rond, à l'aplomb au départ) ; régler diamètre et longueur à gauche ou sur les cotes orange.
2. Déplacer avec les flèches droites, tourner avec les petites flèches courbes ; CathIA affiche l'inclinaison par rapport à la verticale et au sol.
3. Ajouter une seconde traverse, sélectionner les deux pièces, Construire > Assemblages > **Mi-bois** (ou Tenon, Queue d'aronde…). Une fenêtre s'ouvre avec un aperçu 3D en direct et un schéma ; le texte en bas rappelle ce que bloque l'assemblage. Valider avec **Créer**.
4. Une pièce peut cumuler plusieurs assemblages ; chaque opération se modifie (✎) ou se supprime sans toucher aux autres. Les pièces assemblées se déplacent ensemble (Édition > Désolidariser pour les séparer).
5. Allonger une pièce après coup : les assemblages qui la touchent sont recalculés.

### Vérifier la stabilité
Construire > Contrôle > **Stabilité** : CathIA calcule les degrés de liberté de toute la structure (« 1 mobilité restante », la pièce mobile est sélectionnée, ou « rigide »). Ce que bloque chaque assemblage :
| Assemblage | Degrés bloqués | Reste libre |
|---|---|---|
| Tenon rond | 4 | rotation autour du tenon, retrait |
| Tenon plat | 5 | retrait du tenon |
| Queue d'aronde | 5 | glissement dans l'entaille |
| Mi-bois | 5 | décollement des pièces (choisir « chevillé ») |
| Mi-bois chevillé | 6 | rien |
| Cheville | 5 | rotation autour de la cheville |
| Brêlage | 5 | rotation d'une perche sur l'autre (d'où le triangle) |
Ajouter une cheville bloque la rotation d'un tenon rond.

### Partir d'un meuble de référence
Créer > **Meubles de référence** (bibliothèque : établi, banc, fauteuil, table… avec dimensions réglables) ou **Réalisations partagées** (onglet Communauté).

### Plateau, claies, filet
Sélectionner deux supports parallèles (deux traverses), puis Créer > Plateau, claies, filet. Fendre / Quart de bois permettent de poser un plateau ; Répétition (linéaire ou circulaire), Clayonnage automatique et contrôle des Collisions existent aussi.

### Plan et liste de matériel
Onglet **Mise en plan** : pages multiples, projections, disposition automatique, feuille d'installation avec détails, cotes, nomenclature déplaçable, cartouche modifiable en cliquant le texte, impression. Onglet **Nomenclature** : liste des pièces et des opérations, export CSV.

## Piloter CathIA depuis ChatGDB
CathIA n'a plus d'assistant intégré : c'est **ChatGDB qui le pilote** (même canal que les applications de la suite Craft et ScoutMap). L'application expose `window.cathia` avec `commands()`, `execute(id, params)`, `docInspect()` et `request(méthode, params)`.
- **Ouvrir** CathIA avec l'action `ouvrir` (app « CathIA »), puis `api_commandes` pour lister les commandes (filtre `requete`), `api_inspecter` pour l'état du projet (pièces, assemblages, sélection, collisions, matériel, encombrement), `api_executer` pour une commande, `api_lot` pour plusieurs à la suite, `api_requete` pour `render.capture` (image PNG de la vue 3D).
- Repère : X et Y horizontaux, **Z vers le haut**, toutes les longueurs **en mm**, rotations en degrés. Une traverse se définit par ses deux extrémités `de` et `vers`.
- Les paramètres sont vérifiés (nombres, bornes, choix, pièces trouvées par identifiant ou par nom). Une commande refusée **ne change rien** au projet, et chaque commande est **une seule étape d'historique** (`edition.annuler` la défait).
- Un lot peut être **atomique** (`engine.batch` avec `atomique: true` : si une étape échoue, tout est annulé).
- Règle de travail conseillée : inspecter, agir, inspecter, puis vérifier `controle.collisions`, `controle.stabilite` et `controle.materiel` ; proposer `plan.disposition_auto` pour la mise en plan.
- Un meuble courant se construit en une commande : `modele.creer` (établi, banc, banc à dossier, fauteuil, table à pieds en X, table de prépa, table de prépa avec étagère, étagère, vaisselier ; réglages avec `modele.lister`). Depuis l’interface, la fenêtre « Créer à partir d’un modèle » se fait en 3 étapes (Dimensions, Plateaux et étagères, Assemblage) avec des choix visuels ; les réglages fins sont repliés. Types de plateau : claies droites (dans des quarts de bois), claies tressées (sans traverses de largeur intermédiaires : seulement en haut et en bas du meuble), planches fendues (demi-rondins sur quarts de bois), filet de ficelle, ou aucun. Dans la table de prépa avec étagère, une étagère prolonge toujours le plan de travail sur la colonne (plus simple et plus solide), et le plateau du dessous se prolonge aussi sur la colonne.

### Commandes

#### Projet
- `projet.resume` : Titre, nombre de pièces, encombrement, collisions et liste du matériel. Paramètres : limite.
- `projet.nouveau` : Efface le projet en cours (annulable avec edition.annuler).
- `projet.charger` : Remplace le projet par des données CathIA (objet obtenu avec projet.exporter). Paramètres : donnees*.
- `projet.exporter` : Renvoie les données complètes du projet, à ranger ou à recharger plus tard.
- `projet.informations` : Titre, dessinateur, référence et échelle du cartouche. Paramètres : titre, designation, reference, echelle.
- `projet.parametres` : Unité d’affichage, pas de déplacement et de rotation, aimant. Paramètres : unite (cm|mm), pas_deplacement_mm (1|5|10|50|100), pas_rotation_deg (1|5|15|45|90), aimant.

#### Pièces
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

#### Assemblages
- `assemblage.creer` : Tenon-mortaise, mi-bois, queue d’aronde ou chevilles entre deux pièces qui se touchent. Pour un tenon, « a » porte le tenon et « b » reçoit la mortaise. Paramètres : type* (hache|scie|plat|platscie|mibois|aronde1|aronde2|cheville), a*, b*, diametre, profondeur_pct, mortaise (thru|blind).
- `assemblage.serie` : Répète une pièce en ligne (pas en mm) ou en cercle (angle en degrés). « nombre » compte l’original. Paramètres : piece*, type* (lineaire|circulaire), nombre*, direction (X|Y|Z), pas, inverser, axe (X|Y|Z), angle, centre.
- `assemblage.clayonner` : Claies tressées sous et sur au moins 2 supports parallèles (diamètre de 8 à 20 mm). Paramètres : supports*, diametre*, pas, debut, longueur, cavaliers.
- `assemblage.grouper` : Range des pièces dans un assemblage nommé de l’arborescence. Paramètres : pieces*, nom.
- `assemblage.degrouper` : Défait un assemblage de l’arborescence (les pièces restent). Paramètres : assemblage*.

#### Modèles
- `modele.lister` : Meubles prêts à régler et à construire (établi, banc, table, étagère…), avec leurs réglages.
- `modele.creer` : Construit un meuble complet avec ses assemblages. Réglages : voir modele.lister. Paramètres : modele* (etabli|banc|fauteuil|bancdos|bancdiag|table|prepa|cuisine|etagere|vaisselier), reglages. Réglages utiles : étagère `nb` (2 à 6), `ty` et `haut` (droit|tresse|fendu|filet) ; table de prépa `dessous` (filet|droit|tresse|fendu|non) ; table de prépa avec étagère `nb` (étagères au-dessus du plan, 1 à 4), `etage` (droit|tresse|fendu|filet), `dessous` (filet|droit|fendu|non), `cote` (droite|gauche).

#### Sélection
- `selection.definir` : Sélectionne des pièces (liste vide : tout désélectionner). Paramètres : pieces.
- `selection.tout` : Sélectionne toutes les pièces.

#### Vue
- `vue.orienter` : Vue isométrique, de face, de dessus… Paramètres : vue* (iso|front|back|right|left|top|bottom).
- `vue.cadrer` : Ajuste la caméra pour voir tout le projet.
- `vue.projection` : Change le type de caméra. Paramètres : mode* (perspective|orthogonale).
- `vue.cotes` : Montre ou cache les cotes orange dans la vue 3D. Paramètres : afficher*.
- `espace.aller` : Ouvre l’accueil, le modèle 3D, la mise en plan, la nomenclature ou une bibliothèque. Paramètres : espace* (accueil|modele|plan|nomenclature|bibliotheque|partages).

#### Édition
- `edition.annuler` : Annule la dernière modification.
- `edition.retablir` : Rétablit la modification annulée.

#### Contrôle
- `controle.collisions` : Liste les pièces qui se traversent.
- `controle.materiel` : Quantités de bois rond, assemblages, corde, clous cavaliers, et lignes de la liste.
- `controle.stabilite` : Analyse la mobilité du montage (degrés de liberté des assemblages).

#### Plan
- `plan.disposition_auto` : Crée la mise en plan avec les vues du modèle, disposées automatiquement.
- `plan.feuilles_auto` : Crée une feuille d’installation et des feuilles de détail par pièce.

#### Export
- `export.fichier` : Déclenche le téléchargement d’un fichier : plan en PDF/SVG/PNG, vue 3D en PNG/PDF, matériel en CSV, projet en .json ou .html. Paramètres : format* (plan_pdf|plan_svg|plan_png|vue3d_png|vue3d_pdf|materiel_csv|projet_json|projet_html).

## Fichiers et enregistrement
- **Enregistrer** : projet dans le Google Drive de l'utilisateur (dossier CathIA, fichier `nom.cathia` : modèle 3D en .html lisible dans tout navigateur, plan en .svg et vignette), privé, accès limité aux fichiers créés par CathIA.
- **Fichier .json** : sauvegarde du projet sur l'ordinateur ; Ouvrir pour le recharger.
- Exports : PDF (plan, vue 3D), PNG, SVG du plan, CSV du matériel, impression.

## Raccourcis
`Ctrl+Z` annuler, `Ctrl+Y` rétablir, `Ctrl+D` dupliquer, `Suppr` supprimer, `Ctrl+S` enregistrer, `F2` renommer, `Échap` annuler l'action ; `Ctrl+G` grouper, `Ctrl+Maj+G` dégrouper. Double-clic dans la liste : renommer ; dans la 3D : ouvrir l'assemblage.

## Règles de froissartage rappelées par CathIA
Règle du tiers : une mortaise ne dépasse pas le tiers du diamètre de la pièce. Le brêlage est un dernier recours (seul, il laisse tourner ; en triangle, il tient). Paramètres règle l'aimant, le jeu des mortaises, les liaisons.

## Limites
- Les meubles de référence couvrent les meubles courants ; le reste se construit pièce par pièce.
- L'enregistrement Drive demande un compte Google et un consentement d'accès.

## Questions auxquelles la fiche répond
- Comment dessiner une table de camp en froissartage ?
- Comment faire un tenon, un mi-bois ou un brêlage entre deux perches ?
- Comment savoir si mon meuble tient (stabilité) ?
- Comment obtenir le plan coté et la liste des perches à couper ?
- Où sont enregistrés mes projets CathIA ?
- Quelle différence entre CathIA et SoLeadWorks ?


## Menu d'action et degrés de liberté
Chaque assemblage ouvre une fenêtre en 3 colonnes (réglages, aperçu 3D, schéma et degrés de liberté) sans défilement sur PC. Les degrés de liberté dépendent de l'assemblage : tenon rond (4 bloqués : reste le tour et la sortie), tenon plat (5 : reste la sortie), queue d'aronde (5 : reste la coulisse), mi-bois (5, rigide avec cheville), cheville seule (5 : reste la rotation), brêlage en X (reste les ciseaux), équerre (bloque les ciseaux).

## Plan
Cartouche selon ISO 7200 (titre, n° de plan, dessiné par, date, échelle, feuille, format) avec le symbole de projection européenne ; logo SoLeadWorks à côté. Vues, captures et images se déplacent et se redimensionnent à la poignée.

## Mises à jour de l'interface et des modèles (décembre 2026)
- Le ruban ressemble à celui d'Office. L'onglet Édition n'existe plus : Dupliquer, Répétition, Poser au sol et Supprimer sont dans **Construire** (groupe Édition) ; Collisions et Liste des opérations sont dans Contrôle ; Grouper, Dégrouper, Détacher, Rattacher sont réservés au mode expert.
- Le cube de vues a des arêtes arrondies (congés), comme dans FreeCAD.
- Le format d'enregistrement est **.slw.html** (SoLeadWorks). Les anciens fichiers .cathia.html s'ouvrent toujours.
- Les meubles de référence sont des fichiers complets stockés dans le dépôt GitHub (`library/verifies/<modèle>.slw.html`), ouverts instantanément ; le bouton « Personnaliser… » ouvre la fenêtre de réglage (3 étapes).
- Les claies tressées gardent obligatoirement une petite traverse centrale. Les mi-bois entre une traverse et un poteau sont chevillés.
- Table de prépa avec étagère (`cuisine`) : `cote` = droite, gauche ou deux (colonne de chaque côté) ; `nbb` = 1 à 3 plateaux sous le plan (`dessous` : filet, droit, fendu, non).
- **Personnaliser un meuble** : chaque meuble créé à partir d'un modèle (ou ouvert depuis la bibliothèque de référence) garde ses réglages ; Construire › « Personnaliser le meuble » rouvre la fenêtre en 3 étapes et remplace le meuble au même endroit.
- **Compte intranet** : SoLeadWorks reconnaît automatiquement la personne connectée à l'intranet de la fédération (connexion unifiée), sans mot de passe ; la sauvegarde dans Drive passe par ce compte.
- Un onglet **Contrôle** regroupe Stabilité, Collisions et Liste des opérations.
- Entretoises : sous les filets, des traverses de largeur (tenons traversants qui dépassent à peine, comme des chevilles) aux **deux extrémités seulement**, sous le filet le plus bas ; elles empêchent la ficelle tendue de rapprocher les pieds. Les filets sont légèrement creusés et posés dans le plan médian des deux traverses.
- **Plateau ou filet ?** Dans la fenêtre de création, on choisit d'abord *Plateau* ou *Filet* (ou *Aucun*), puis le type précis : pour un plateau, claies droites, claies tressées ou planches fendues (posées face plate vers le haut sur les traverses) ; pour un filet, la forme des mailles, en icônes : **losange** (par défaut : ficelle passée dessus-dessous sur les deux traverses, les brins se croisent), **triangles** (comme le losange, plus un brin d'une traverse à l'autre noué sur les deux brins qui se croisent) ou **carrés/rectangles** (ficelle enroulée autour des traverses sans passer dessus-dessous, puis brins tendus dans l'autre sens, un seul brin à chaque fois : mailles plus serrées).
- **Table de prépa simple** : on choisit le nombre de plateaux sous le plan, de 0 à 3 (le plateau du dessus est toujours là).
- **Cadre : trois choix réellement différents** : *Mi-bois + tenons* (cadre du haut en mi-bois, traverses basses à tenons), *Tenons seuls*, *Mi-bois seuls* (les traverses basses croisent les pieds, entaillés à mi-épaisseur et chevillés, sans tenon ; pour l'instant sur la table de prépa simple).
- **Établi de camp** : diamètre des pieds réglable de 40 à 80 mm (60 par défaut). Une ficelle relie le centre du palonnier à la pédale ; deux boucles relient les bouts du palonnier à la bûche : en appuyant sur la pédale, la traction serre la bûche.
- **Fichier** (comme dans Word) : un volet à gauche (Accueil, Nouveau, Ouvrir, Enregistrer, Exporter et imprimer, Partager, Compte). Le projet en cours est **enregistré automatiquement dans le navigateur** (sur cet appareil seulement, ce n'est pas une sauvegarde) ; le fichier .slw.html se télécharge à la demande (dossier Téléchargements) ; l'envoi dans Google Drive (dossier CathIA) n'est **pas automatique**. « Proposer à la communauté » concerne uniquement le modèle ouvert (son nom et son nombre de pièces sont rappelés) : deux fichiers sont téléchargés puis déposés sur GitHub, l'équipe les relit avant publication.
- L'image de l'accueil alterne entre plusieurs meubles de référence (grandes images dans `library/hero/`).
- Le dépôt GitHub s'appelle maintenant **fsggb/SoLeadWorks** (ancien nom CathIA).
- **Plateau par plateau** : dans la fenêtre de création de la table de prépa (simple ou avec colonne), chaque plateau sous le plan et chaque étagère de la colonne porte une **pastille dorée** dans l'aperçu 3D ; un clic ouvre la liste des types (claies droites, tressées, planches fendues, filet, aucun) pour ce niveau seulement, avec « Revenir au réglage général ». Pas encore disponible pour l'étagère simple.
- **Atelier** : le rail n'a plus de boutons séparés « Modèle 3D » et « Plan » ; un sélecteur **Atelier** (à gauche de la barre d'onglets, avant « Fichier ») ouvre la liste (Modèle 3D, Mise en plan, et en mode expert Esquisse, Nomenclature), comme dans SolidWorks ou FreeCAD.
- **Fichier exporté (.slw.html)** : en-tête bleu avec les logos de la fédération et de SoLeadWorks, et un **cube de vues** cliquable (Face, Dessus, Droite…) à la place des boutons de vues.
- La bibliothèque de meubles de référence replie ses filtres derrière un bouton « Filtres ». Le volet gauche de Fichier est clair. L'image d'accueil change toutes les 24 secondes.
- **Mise en plan, comme dans Word** : un clic sur une vue, une image ou un tableau (nomenclature, tableau des assemblages) l'entoure d'un cadre bleu avec 8 petits carrés (coins et côtés) pour redimensionner et une poignée ronde au-dessus pour la **rotation** (Maj = pas de 15°). On déplace l'élément en le tirant par son contenu ou par son cadre. Les vues, images et tableaux peuvent dépasser un peu de la feuille (une partie reste toujours dedans). La disposition automatique n'est qu'un point de départ : toute vue déplacée n'est plus replacée. Les cotes se glissent pour changer leur écartement. **Suppr** supprime l'élément sélectionné (la nomenclature se masque, le tableau des assemblages se retire ; ils se réactivent dans Format et cartouche). **Relier** : Maj + clic ajoute des éléments à la sélection (Ctrl + A : tout) ; clic droit ou Ctrl + G : **Grouper** (les éléments se déplacent d'un bloc), Ctrl + Maj + G : Dissocier ; clic droit › **Aligner** (gauche, centre, droite, haut, milieu, bas) ou **Répartir**. Ctrl + clic sur deux arêtes d'une vue = cote. **Cartouche** : on le tire à la souris (un simple clic sur une case la modifie) ; clic droit › Replacer en bas à droite. **Tableaux** : poignées gauche/droite = largeur des colonnes, haut/bas = hauteur des lignes, coins = taille du texte.


- **Réglage par plateau** : pour la table de prépa, la table de cuisine et l'**étagère simple**, chaque plateau/étagère (et celle du haut) a sa pastille dorée dans l'aperçu 3D pour choisir claies droites, tressées, planches fendues ou filet. « Mi-bois seuls » (cadre) s'applique à la prépa, à la cuisine et à l'étagère. Sur l'établi, les deux boucles de ficelle autour du rondin passent dans la fente entre les perches.

## Vocabulaire de l'interface (décembre 2026)
- **Modèle 3D** : votre projet en cours (onglet du bas « Modèle 3D »). **Meuble de référence** : un meuble de la bibliothèque (établi, banc, table…), onglet **Meubles** du rail. **Réalisation** : ce que publient d'autres groupes, onglet **Communauté** (« Réalisations partagées »).
- Accueil : le bouton « Partir d'un meuble de référence » ouvre la bibliothèque ; la galerie d'images de l'accueil a des **flèches discrètes** (au survol) et des pastilles pour changer de meuble ; le défilement automatique (24 s) repart de zéro après un clic.

## Réglage étagère par étagère (assistant de création)
- Pour l'étagère simple, la table de cuisine et la table de prépa, l'étape « Plateaux et étagères » (ou « Étagères », « Dessous ») propose : **choisir l'étagère** dans la liste (ou cliquer sur son étiquette dorée dans l'aperçu 3D), puis **Plateau / Filet / Rien**, le **type de plateau** (claies droites, tressées, planches fendues) ou la **forme des mailles du filet** (losange, triangles, carrés), et le bouton **Appliquer à toutes les étagères**.

## Mise en plan : pages, arêtes, cartouche
- **Onglets du bas** : « Modèle 3D » et une page par mise en plan, plus « + Page » et « + Mise en plan » ; l'atelier change tout seul.
- **Arêtes et cotes** : dans l'outil Sélection, un **clic sur le trait** d'une arête la sélectionne ; **glisser** déplace la vue (le déplacement n'est jamais bloqué) ; **Ctrl ou Maj + clic** en choisit une deuxième. Une barre propose alors Longueur, Horizontale, Verticale, Alignée (diagonale), Distance ou Angle. Échap efface la sélection.
- **Cartouche** (modèle de type TechDraw) : colonnes H à A, lignes 4 à 1, cartouche avec dessiné par, date, vérifié par, format (un clic bascule A3 / A4), symbole de projection, échelle, masse, titre, sous-titre, n° de plan, feuille et tableau de révisions ; il se déplace. Le logo SoLeadWorks est à côté, hors du cadre. L'export PDF reste aux dimensions A3.
- **Édition sur place** : un clic sur un texte du cartouche (ou un double-clic sur un texte libre) permet d'écrire directement dans la case, sans boîte de saisie visible.
- **Relier** : Maj+clic pour plusieurs éléments, Grouper (Ctrl+G), Dissocier (Ctrl+Maj+G), Aligner / Répartir.

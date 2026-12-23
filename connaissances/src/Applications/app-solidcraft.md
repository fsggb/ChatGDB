---
id: app-solidcraft
titre: SolidCraft, modélisation 3D paramétrique (tuile SolidWorks)
theme: Applications
type: application
sources:
  - titre: SolidCraft - README.md
    url: https://github.com/tangency-labs/solidcraft
  - titre: SolidCraft - docs/capabilities.md
    url: https://github.com/tangency-labs/solidcraft/blob/main/docs/capabilities.md
  - titre: SolidCraft - guide (getting-started, ui-tour, shortcuts, files, features, sketching)
    url: https://docs.solidcraft.io/
  - titre: ScoutCAD - dépôt de la version de l'intranet
    url: https://github.com/JavaBatchCSS/ScoutCAD
  - titre: SolidCraft - docs/browser-api.md
    url: https://github.com/tangency-labs/solidcraft/blob/main/docs/browser-api.md
mots_cles: SolidCraft, SolidWorks, Solid Works, Solidworks, ScoutCAD, Scout CAD, pièce, porte-foulard, CAO, 3D, paramétrique, esquisse, contrainte, cote, extrusion, révolution, congé, assemblage, STEP, STL, 3MF, impression 3D, timeline
liens: app-cadcraft, app-soleadworks, applications-panorama
resume: SolidCraft est un logiciel libre de CAO 3D paramétrique, ouvert par la tuile « SolidWorks » de l'intranet. La fiche explique son interface en français, une première pièce, les fonctions, l'enregistrement dans le navigateur, les formats STEP, STL ou 3MF, les raccourcis et les problèmes fréquents.
---

## À quoi sert SolidCraft
Application libre (MIT/Apache, Tangency Labs) de **CAO 3D paramétrique** écrite en Rust, comparable dans l'usage à SolidWorks ou Fusion : on dessine des esquisses contraintes, on les transforme en volumes, et changer une cote reconstruit le modèle. Pour des scouts : modéliser une pièce à imprimer en 3D (porte-foulard, insigne, crochet), une pièce mécanique d'un projet, un objet en vue de sa fabrication. Pour le froissartage, préférer la tuile SoLeadWorks.
Statut : « précoce mais utilisable pour des pièces simples ».

## Ouvrir SolidCraft (tuile SolidWorks)
- Adresse : https://fsggb.github.io/ScoutCAD/?lang=fr, qui renvoie vers https://javabatchcss.github.io/ScoutCAD/?lang=fr. Ce changement d'adresse est normal.
- Dans l'intranet : page Outils, tuile « SolidWorks », visible une fois connecté. L'application elle-même ne demande pas de compte.
- Ce n'est **pas** le logiciel SolidWorks du commerce, mais SolidCraft, un logiciel libre indépendant. La page s'appelle aussi ScoutCAD.
- Version affichée en haut à droite : 0.27.1 au 23 décembre 2026.

## Interface
- **Barre du haut** : page d'accueil (maison), menu **Fichier**, enregistrer, annuler, rétablir, un onglet par conception ouverte ; à droite, préférences, aide (?) et « Signaler un bug ».
- **Accueil** : nouvelle conception, ouvrir, importer, et des exemples à explorer.
- **Ruban** : onglets **Modèle**, Surface, Assembler, Insérer, Inspecter, Gérer, Vue, Tôlerie, Mécano-soudure. « Rechercher des commandes » (touche S) retrouve une fonction.
- **Navigateur** (à gauche) : corps, esquisses, origine, fonctions ; l'œil affiche ou masque.
- **Vue 3D** : clic = sélection, molette = zoom, clic droit glissé = tourner, bouton du milieu = déplacer.
- **Historique** (en bas) : la suite des fonctions ; double-clic pour en modifier une.
L'interface est en français, mais quelques commandes restent en anglais, par exemple « Download design » ou « Export STL… ».

## Fonctions principales
- **Esquisses** sur plans d'origine, plans décalés ou faces planes : lignes, rectangles, cercles, arcs, polygones, oblongs, ellipses, splines, texte ; géométrie de construction, projection, ajustement, congés.
- **Contraintes et cotes** : coïncidence, horizontal/vertical, parallèle, perpendiculaire, tangent, égal, concentrique, symétrie, fixe ; cotes linéaires, rayon, diamètre, angle pilotées par des paramètres. Une géométrie entièrement contrainte devient noire.
- **Fonctions** : extrusion, révolution, balayage, lissage, congé, chanfrein, coque, dépouille, perçages, filetages, répétitions, symétrie, découpe et combinaison de corps.
- **Paramètres et configurations** avec expressions et unités (`2 * width + 5 mm`).
- **Assemblages** : composants, articulations, études de mouvement, interférences, propriétés de masse.
- **Tôlerie** (plis, déplié) et fonctions pour boîtiers plastiques.
- **Mesure** (touche I), mesure rapide optionnelle.

## Pas à pas : une première pièce
1. Fichier › **Nouvelle conception** (`Ctrl+N`).
2. Modèle › **Nouvelle esquisse**, puis cliquer un plan.
3. `R` : rectangle ; cliquer deux coins.
4. `D` : cote ; cliquer un côté, taper la valeur, Entrée. Recommencer pour l'autre côté.
5. **Terminer l'esquisse**, puis **Extrusion** (`E`) : saisir la hauteur, valider.
6. **Congé** (`F`) : cliquer des arêtes, saisir le rayon.
7. Pour changer une cote : double-clic sur la fonction dans l'Historique. Le modèle se reconstruit.
8. Enregistrer (`Ctrl+S`), puis Fichier › « Export STL… » ou « Export 3MF… » pour l'imprimante 3D.

## Fichiers
- **Format natif** : `.sc` (les `.solidcraft` des anciennes versions s'ouvrent encore) ; JSON aussi en ouverture, Save As et export.
- **Export** : STEP (AP242, avec noms, couleurs et assemblages), IGES 5.3, 3MF, STL (binaire/ASCII), OBJ, URDF (assemblages articulés), DXF de la vue courante.
- **Import** : STEP/STP, IGES/IGS (comme corps de base), 3MF, STL, OBJ, glTF/GLB (comme maillages, qui s'affichent, se mesurent et s'exportent mais ne prennent pas de fonctions volumiques).
- **Enregistrer dans le navigateur** : dans Chrome, Edge et Opera, Enregistrer sous ouvre la boîte d'enregistrement et écrit le `.sc` dans le dossier choisi ; Enregistrer réécrit ensuite le même fichier. Dans Firefox et Safari, Enregistrer garde les designs dans le stockage privé du navigateur (effacer les données du site peut les supprimer). **Fichier > Download design** télécharge une copie dans tout navigateur ; **Fichier > Files in this browser…** liste les designs gardés. Taille maximale dans le navigateur : 512 Mo pour un STEP, 256 Mo pour une conception. Rien n'est envoyé dans GitHub ni dans l'intranet : les fichiers restent chez vous.
- Fichier > « Installer l'app… », quand le navigateur le permet, installe SolidCraft comme application (hors ligne).

## Raccourcis clavier (par défaut, modifiables dans Fichier > Raccourcis clavier…)
| Touche | Commande | Touche | Commande |
|---|---|---|---|
| L | Ligne | E | Extrusion |
| R | Rectangle deux points | Q | Press Pull |
| C | Cercle centre-diamètre | F | Congé |
| D | Cote d'esquisse | H | Perçage |
| X | Construction | M | Déplacer/copier |
| O | Décalage | J | Articulation |
| T | Ajuster | I | Mesure |
| P | Projeter | A | Apparence |
Ctrl+Z / Ctrl+Y annuler / rétablir ; Ctrl+N nouveau ; Ctrl+O ouvrir ; Ctrl+S enregistrer ; Ctrl+Maj+S enregistrer sous ; Suppr supprimer. Vues : Ctrl+1 avant, Ctrl+2 arrière, Ctrl+3 gauche, Ctrl+4 droite, Ctrl+5 dessus, Ctrl+6 dessous, Ctrl+7 isométrique, Ctrl+8 normal à la sélection. S recherche de commande ; V afficher/masquer ; F2 renommer ; F6 ajuster la vue ; flèches = tourner la vue de 15° ; Échap annule la commande ou la sélection.

## Liens d'action (paramètres d'adresse documentés)
- `?sample` : ouvre la pièce d'exemple.
- `?webgl` : force WebGL2 si WebGPU manque ou se comporte mal (`?webgpu` pour revenir).
- `?open=<URL HTTPS encodée>` : ouvre un design `.sc` hébergé, comme copie non enregistrée (le serveur doit autoriser CORS).
- `?embed` (avec `open`) : vue intégrée sans ruban ni menus.
Exemple : `https://fsggb.github.io/ScoutCAD/?lang=fr&sample`.
Dans la console du navigateur, `window.solidcraft` (`execute`, `request`, `commands`, `inspect`) pilote le design ouvert.

## Problèmes fréquents et solutions
| Problème | Solution |
|---|---|
| L'adresse passe de fsggb.github.io à javabatchcss.github.io | C'est normal : c'est là que l'application est publiée. |
| Écran figé sur « Chargement » ou affichage abîmé | Le premier chargement est long. Ensuite, essayer https://fsggb.github.io/ScoutCAD/?lang=fr&webgl, qui utilise un affichage plus compatible (`?webgpu` revient en arrière). |
| Je ne retrouve pas mon fichier | Firefox et Safari le gardent dans le navigateur : Fichier › « Files in this browser… ». Dans Chrome ou Edge, il est dans le dossier choisi. |
| Je veux une copie sûre ou changer d'ordinateur | Fichier › « Download design » télécharge le `.sc`. |
| Je ne peux ni arrondir ni percer un STL importé | Un maillage ne reçoit pas les fonctions volumiques. Partir d'un STEP, ou redessiner la pièce. |
| Un bouton est grisé dans Fichier | Aucune conception n'est ouverte : en créer ou en ouvrir une. |
| L'interface est en anglais | Ouvrir l'adresse avec `?lang=fr`. |

## Limites
- Logiciel jeune : pièces simples fiables, cas complexes encore incomplets ; garder des copies.
- Les maillages importés (STL, OBJ…) ne reçoivent pas de fonctions volumiques (conversion possible pour des pièces simples).
- Navigation 3D et WebGPU selon le navigateur ; souris 3D lue par la Gamepad API (pas dans Firefox).
- Certains noms de commandes restent en anglais.

## Questions auxquelles la fiche répond
- La tuile « SolidWorks » est-elle le vrai SolidWorks ?
- Comment dessiner une pièce simple et la coter ?
- Comment exporter en STL ou 3MF pour une imprimante 3D ?
- Où est enregistré mon design dans le navigateur ? Comment en garder une copie ?
- Quels sont les raccourcis clavier ?
- Peut-on ouvrir un fichier STEP ?

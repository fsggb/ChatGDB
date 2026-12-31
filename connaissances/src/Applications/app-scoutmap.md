---
id: app-scoutmap
titre: ScoutMap (tuile Cartographie), cartes IGN pour raids et grands jeux
theme: Applications
type: application
sources:
  - titre: ScoutMap - historique des versions (4.5.0, 31/12/2026)
    url: https://github.com/fsggb/ScoutMap/blob/main/CHANGELOG.md
  - titre: ScoutMap - guide d'utilisation
    url: https://github.com/fsggb/ScoutMap/blob/main/docs/guide.md
  - titre: ScoutMap - fiche CHATGDB.md (commandes)
    url: https://github.com/fsggb/ScoutMap/blob/main/CHATGDB.md
  - titre: ScoutMap - partage en direct et application Android
    url: https://github.com/fsggb/ScoutMap/tree/main/docs
mots_cles: ScoutMap, Scout Map, IGR ScoutMap, Cartographie, Cartes IGN, carte, IGN, SCAN 25, itinéraire, raid, randonnée, azimut, boussole, course d'orientation, GPX, KML, feuille de route, dénivelé, grand jeu, impression, hors connexion, hors ligne, application Android, APK, iPhone, partage en direct, QR code, appel vocal, météo, 3D, survol, vidéo, photos au sol, Street View, réalité augmentée, avions
liens: app-scouthub, app-chatgdb, applications-panorama
resume: ScoutMap, tuile « Cartographie » de l'intranet, prépare raids, azimuts et grands jeux sur les cartes IGN, sans compte. La fiche explique le tracé, l'impression à l'échelle, le hors connexion, l'application Android, le partage en direct avec appel vocal, la météo et la 3D, les problèmes fréquents, et les liens et commandes utilisables par ChatGDB.
---

## À quoi sert ScoutMap
ScoutMap (nom complet : IGR ScoutMap) prépare les sorties sur les cartes IGN :
- **itinéraire à pied** : distance, temps de marche, dénivelé, feuille de route imprimée ;
- **azimuts** : azimut, contre-azimut, distance, pour la course d'orientation ;
- **grand jeu** : carte illustrée, équipes, bases, légende ;
- **sur le terrain** : cartes hors connexion, position, boussole, partage entre chefs.
La fiche décrit la version 4.5.0 du 31 décembre 2026.

## Ouvrir ScoutMap
- Adresse : https://fsggb.github.io/ScoutMap/
- Dans l'intranet : page Outils, tuile « **Cartographie** ». Elle est publique, visible même en invité.
- **Aucun compte** n'est nécessaire. Le travail est enregistré automatiquement dans le navigateur.

## Se repérer sur ordinateur
- **Accueil** (au démarrage sur ordinateur ; ensuite par le logo, Fichier › Accueil, ou Menu › Accueil et astuces sur téléphone) : Reprendre le dernier travail, Nouvel itinéraire, Nouveau grand jeu, Ouvrir un fichier, Voir la carte ; six astuces animées de quelques secondes avec « Essayer » ; tous les travaux enregistrés, avec une recherche ; tutoriels vidéo, cartes hors connexion, installation. Une case en bas de la page empêche l'ouverture au démarrage.
- **Thème sombre** : Affichage › Thème sombre, ou Réglages › Thème (clair, sombre, automatique). La carte et les impressions gardent leurs couleurs.
- **Barre latérale** : Accueil, outil en cours, **Tracés** (bibliothèque), **Partage**, Notifications, Réglages.
- **Menus** : Fichier, Édition, Outils, Affichage, Aide.
- **Sur la carte** : boutons **Itinéraire** et **Azimut**, recherche, zoom, Ma position, boussole (N), **3D**, météo, photos au sol, « Fonds et infos », échelle.
- Le bouton Retour ne fait pas quitter l'application : il ferme ce qui est ouvert ou ramène à l'accueil.

## Se repérer sur téléphone
La carte occupe tout l'écran. Quatre onglets en bas : **Carte**, **Mes tracés**, **Partage**, **Menu**. Toucher la carte ne pose un point qu'après avoir touché « **Tracer un itinéraire** » ou « Modifier ». Le Menu contient nouveau grand jeu, ouverture d'un fichier, impression, GPX, météo, cartes hors connexion, réglages et tutoriels.

## Tracer un itinéraire à pied
1. Accueil › **Nouvel itinéraire** (sur téléphone : « Tracer un itinéraire »).
2. Cliquer le départ, puis les étapes. ScoutMap suit les routes et sentiers.
3. Choisir **Boucle** ou **Aller simple**. Avec deux points seulement, il n'y a pas de boucle.
4. Glisser un point pour le déplacer ; `Suppr` pour le retirer ; glisser la poignée dans la liste pour changer l'ordre.
5. Lire le profil d'altitude, la marche « relief compris » et la nature du parcours (route, chemin, sentier).
« Options du parcours » : plus rapide ou plus court, distance maximale. Réglages › Itinéraire : allure, ordre de passage libre, éviter de repasser par le même chemin.
Carte dézoomée, le point se pose sur l'église du village ; clic droit › « Remettre à l'endroit où j'ai cliqué ».

## Faire préparer la sortie par ChatGDB
Demander par exemple : « Prépare une boucle de 12 km au départ de Vézelay, moins de 350 m de montée, samedi, départ 9 h ». ChatGDB ouvre ScoutMap et :
- propose jusqu'à trois itinéraires par les chemins, **mesurés** (distance, dénivelé, lieux intéressants) ;
- contrôle les passages raides, la météo aux heures de marche et la marge avant la nuit ;
- trace une **zone de grand jeu** le long de vrais chemins ou sur les limites du cadastre, puis vérifie les dangers (routes, eau, falaises, bâtiments).
L'accord du propriétaire reste nécessaire, et le chef vérifie toujours sur place.

## Envoyer une carte en page HTML
Fichier › Enregistrer (`Ctrl` + `S`) crée une page web .html : ce fichier s'ouvre partout avec la carte IGN (connexion nécessaire). L'autorisation inscrite dans le fichier dure un an et couvre seulement la zone du travail. Une page exportée avant la version 4.5.0 est à exporter de nouveau.

## Azimuts et épreuve à la boussole
- Bouton **Azimut** : le point suivant est relié en ligne droite, avec azimut, contre-azimut et distance. On peut mélanger chemins et azimuts dans un même parcours.
- Dans un itinéraire, l'azimut est en degrés, au nord magnétique, avec une déclinaison estimée automatiquement.
- « Placer le point suivant par azimut et distance » pose un point sans cliquer la carte.
- Un relevé d'azimuts seul existe aussi : https://fsggb.github.io/ScoutMap/?nouveau=az. Là, unité (degrés, grades, millièmes), nord et déclinaison se règlent dans Réglages › Azimuts.
- **Épreuve sans carte** : Options du parcours › « Carte (épreuve à la boussole, sans carte) » masque la carte sous les azimuts, ou toute la carte. Le masque s'imprime.

## Créer une carte de grand jeu
1. Accueil › **Nouveau grand jeu**. L'assistant demande nom, échelle, thème et effets.
2. Thèmes : Moyen Âge, Croisades, Antiquité romaine, Vikings, Guerres de Vendée, Résistance 1940-44, Première Guerre mondiale, Pirates et mer, Far West, ou thème libre.
3. Outils : Sélection, Zone, Rectangle, Cercle, Ligne, Flèche, Croix, Texte. Double-clic pour finir une zone ou une ligne.
4. Le panneau propose éléments, équipes et bases, terrains, images et blasons, calques, effets.
5. Donner un nom à un élément l'ajoute à la légende.

## Fonds de carte et informations
Bouton **Fonds et infos** :
- **Fond** : SCAN 25 (carte IGN au 1 : 25 000, par défaut), photos aériennes, LiDAR en relief. « Tous les fonds de carte… » ajoute Plan IGN, OpenTopoMap, OpenStreetMap, OSM France, CyclOSM, satellite Esri, photos 1950-65, carte de 1950, État-major, Cassini.
- **Informations** à superposer : ombrage, relief LiDAR, pentes, cadastre, soleil en direct, eau potable, courbes de niveau, sentiers balisés (GR). Rien n'est ajouté par défaut.
- **Grille** : quadrillage affiché et imprimé.
La date de mise à jour des données IGN est indiquée.

## Rechercher un lieu ou des coordonnées
Le champ de recherche accepte un lieu, une adresse, un sommet, des coordonnées (degrés décimaux, degrés-minutes-secondes, Lambert 93, UTM) et un lien Google Maps, OpenStreetMap ou Géoportail.

## Imprimer ou faire un PDF
**Imprimer / PDF** (`Ctrl+P`) propose, au choix ou tout ensemble :
- **Feuille de route** : une page A4 avec distance, dénivelé, étapes, notes, numéros d'urgence ;
- **Cartes de l'itinéraire** : feuilles F1, F2… en A4 ou A3, au 1 : 10 000, 1 : 25 000 ou 1 : 50 000, avec planche d'assemblage. Seules les feuilles traversées par le tracé sont imprimées ;
- **Carte générale** : toute la zone sur une seule feuille.
« Voir l'aperçu », corriger les textes directement sur les feuilles, puis Imprimer ou Enregistrer en PDF. **Imprimer à 100 %**, sans « ajuster à la page », pour garder l'échelle.
Un PDF fait par ScoutMap se rouvre dans ScoutMap et redevient modifiable.
**Plusieurs tracés à la fois** : Tracés, Ctrl + clic sur chacun, puis Imprimer. Un onglet par tracé dans l'aperçu.

## Enregistrer, ouvrir, exporter un tracé
- **Enregistrer** (`Ctrl+S`) : une page web `.html` qui se rouvre dans ScoutMap et se partage.
- **Exporter la trace en GPX** (menu Fichier) : pour une montre, un GPS ou une autre application.
- **Ouvrir** (`Ctrl+O`) : page ScoutMap `.html`, PDF ScoutMap, GPX, KML, GeoJSON.
- **Tracés** : tous les travaux gardés dans ce navigateur, à renommer, afficher ensemble ou imprimer.

## Emporter une carte hors connexion
1. Avec du Wi-Fi, avant de partir : menu Outils (ou Menu sur téléphone) › hors connexion › « Choisir la zone sur la carte… ».
2. Déplacer la carte pour cadrer. Par défaut : une feuille A0 au 1 : 25 000, soit 21 × 30 km, en SCAN 25. Elle pèse une centaine de Mo.
3. Toucher **Enregistrer cette zone** et garder la page ouverte jusqu'à la fin.
4. Réglages › Hors connexion : toucher **Protéger** pour que le navigateur n'efface pas les cartes.
Sans réseau marchent : cartes enregistrées (contour vert), tracés, position, boussole, impression, points en ligne droite. Demandent du réseau : calcul d'un chemin, altitudes, recherche, partage, 3D et météo.

## Installer ScoutMap, application Android ou iPhone
Accueil › **Installer l'application** propose deux versions, avec les mêmes outils :
- **Multi-appareils** (iPhone, iPad, Android, ordinateur) : le site avec son icône. Sur iPhone, dans Safari : Partager › Sur l'écran d'accueil.
- **Application Android** (`ScoutMap.apk`, Android 8 ou plus) : elle n'est pas sur le Play Store. Télécharger https://fsggb.github.io/ScoutMap/ScoutMap.apk, l'ouvrir dans Téléchargements, toucher Installer et autoriser l'installation si le téléphone le demande. Elle démarre sans réseau et se met à jour seule.

## Position et boussole sur le terrain
- **Ma position** : un appui affiche votre point et la carte le suit.
- **Boussole** : la carte tourne dans la direction du téléphone ; un nouvel appui remet le nord en haut.
- Réglages › Général › « Tester la boussole de cet appareil » vérifie le téléphone. Un ordinateur n'a pas de boussole.

## Partager en direct avec d'autres chefs
1. Bouton **Partage**, puis « Sur le terrain : je dirige, les autres suivent » ou « Préparer à plusieurs : tout le monde modifie ».
2. Donner son prénom, puis envoyer le lien ou montrer le **QR code** (bouton Inviter). Les invités n'ont rien à installer ni de compte à créer.
3. Chacun voit la carte, les personnes qui montrent leur position et la **discussion** (photos, messages vocaux de 2 minutes, documents de 650 Ko au plus).
4. Le chef peut verrouiller la modification. « Terminer le partage » efface tout ; un partage inactif est effacé après 3 jours.
Tout est chiffré avec une clé contenue dans le lien : le donner seulement aux personnes concernées.

## Appel vocal de groupe
Dans le partage, le bouton téléphone appelle les personnes connectées. Elles choisissent « Rejoindre » ou « Plus tard ». Audio seul, **8 personnes au plus**. Il faut que ScoutMap soit ouvert pour entendre la sonnerie. Garder l'écran allumé : le téléphone coupe souvent le micro quand il se verrouille, surtout l'iPhone.

## Relief 3D, survol et vidéo
- **3D** met n'importe quel fond en relief ; le même bouton ramène à plat. Deux doigts ou clic droit maintenu pour tourner et incliner.
- Outils › **Survol de l'itinéraire en 3D** : la caméra suit le parcours, hauteur de 2 à 4 000 m et vitesse réglables.
- Outils › **Simulation du parcours…** montre altitude, pente et temps de marche.
- « Exporter en vidéo… » fabrique un MP4, à enregistrer ou partager. Garder la page ouverte pendant la fabrication.
- Clic droit (appui long) › **Ce qu'on voit d'ici** colore ce qui est visible jusqu'à 5 km.

## Météo, ciel et photos au sol
- **Ciel et météo** (bouton près de 3D, menu Affichage, ou appui long) : météo sur la carte à l'heure choisie, avec un indice de fiabilité, soleil, lune, neige, pluie, webcams proches.
- **Lever les yeux vers le ciel** : étoiles, planètes et nom des sommets visibles depuis le sol.
- **Avec la caméra** (téléphone, depuis cette vue) : sommets, itinéraire et étapes se posent sur l'image filmée. Rien n'est enregistré ni envoyé.
- **Photos au sol** : l'équivalent de Street View, avec les photos libres disponibles jusqu'à 3 km. S'il n'y en a pas, un bouton ouvre Google Street View.

## Avions en direct : pas encore disponible
Une couche « Avions en direct » est préparée dans le code, mais elle n'est pas proposée dans l'application au 23 décembre 2026. Si on la demande, dire qu'elle n'est pas encore en service.

## Problèmes fréquents et solutions
| Problème | Solution |
|---|---|
| Je touche la carte et aucun point ne se pose | Toucher d'abord « Tracer un itinéraire » ou « Modifier » (téléphone), ou le bouton Itinéraire ou Azimut (ordinateur). |
| La boucle ne se ferme pas | Il faut au moins trois points et l'option Boucle. |
| L'application semble ancienne | Réglages › Général › « Forcer la mise à jour maintenant », ou « Mettre à jour » dans la notification. |
| La carte SCAN 25 ne s'affiche pas | Choisir Plan IGN dans Fonds et infos : le SCAN 25 passe par un serveur de la fédération. |
| Je ne trouve pas Courbes de niveau ou Sentiers balisés | Ils sont déjà dessinés sur le SCAN 25, donc masqués. Changer de fond pour les voir dans la liste. |
| « Je n'arrive pas à trouver de chemin proche de ce point » | Déplacer le point, ou clic droit › « Placer un point en ligne droite ». |
| « Position refusée » | Autoriser la localisation pour le site dans le navigateur et le téléphone. |
| La boussole ne répond pas | Android : Chrome › Paramètres des sites › Capteurs de mouvement. iPhone : accepter « Mouvement et orientation ». |
| Il manque un morceau de carte sans réseau | Réglages › Hors connexion › **Compléter**, dès qu'il y a du réseau. |
| « Zone trop grande » ou « Espace de stockage plein » | Choisir un format plus petit ou un seul fond ; supprimer une carte enregistrée. |
| Mes tracés ont disparu | Ils sont gardés dans un seul navigateur. Reprendre le même appareil ; pour l'avenir, enregistrer en `.html`. |
| « Lien incomplet » ou lien de l'ancien partage | Demander un nouveau lien ou scanner de nouveau le QR code. |
| « Connexion perdue » dans le partage | Garder la page ouverte : la connexion se refait seule. Bouton « Réessayer » sinon. |
| L'échelle imprimée est fausse | Imprimer à 100 %, sans ajustement à la page. |
| La vidéo ne passe pas dans WhatsApp | Le navigateur a produit un WebM. La refaire avec Chrome, Edge, Safari ou l'application Android. |
| L'application Android ne se met pas à jour | Les versions 2.17 demandent une réinstallation à la main du nouvel APK, par-dessus. Avant Android 12, il faut confirmer. |
| Je ne trouve plus l'outil Mesures | Il n'est plus dans les menus. Pour une distance, poser deux points avec Azimut. |
Autre problème : le contact du service informatique est dans le menu Aide.

## Raccourcis clavier
`Ctrl+Z` / `Ctrl+Y` annuler / rétablir ; `Ctrl+O` ouvrir ; `Ctrl+S` enregistrer (.html) ; `Ctrl+P` imprimer ; `Suppr` retirer le point ou l'élément ; `Échap` revenir au déplacement ; Maj + clic : point en ligne droite ; clic droit (appui long) : menu du lieu ou du point.

## Liens d'action (ChatGDB peut préparer la carte)
Base : `https://fsggb.github.io/ScoutMap/` suivie de paramètres facultatifs, encodés pour une URL (espace = %20) :
- `lieu=Lyon` : cherche le lieu et centre la carte ; `zoom=14` (2 à 19), avec `lieu` ou `centre`.
- `centre=45.76,4.83` : centre sur des coordonnées (latitude,longitude).
- `fond=` : `scan25` (IGN 1 : 25 000, jusqu'au zoom 16), `plan`, `ortho`, `lidarsurf`, `otm`, `osm`, `osmfr`, `cyclosm`, `esri`, `etat`, `cassini`, `cassiniroi`, `carte1950`, `photo1950`.
- `couches=contour,shade,slope,cadastre,hiking,lidar,soleil,water` : affiche ces informations et masque les autres. `contour` et `hiking` n'apparaissent pas sur `scan25`.
- `itineraire=Lyon|Villeurbanne|45.7,4.9` : de 2 à 12 étapes séparées par `|` ; `boucle=1` revient au départ (3 étapes au moins) ; `titre=Sortie%20du%20samedi` nomme le projet.
- `nouveau=route`, `nouveau=az` ou `nouveau=game` : nouvel itinéraire, azimuts ou grand jeu.
- `ouvrir=horsconnexion` ou `ouvrir=bibliotheque` : cartes hors connexion ou bibliothèque des tracés.
Exemple : `https://fsggb.github.io/ScoutMap/?itineraire=Annecy|Talloires|Menthon-Saint-Bernard&boucle=1&titre=Sortie%20du%20lac&fond=plan`.
Un lieu ambigu ou introuvable peut fausser le tracé : demander à la personne de vérifier les étapes.

## Commandes de pilotage pour ChatGDB
Après ouverture de l'application, `api_commandes` donne la liste complète avec les paramètres. Principales commandes :
- **Projet** : `project.new`, `project.rename`, `library.list`, `library.open`, `library.show`.
- **Itinéraire** : `route.add`, `route.add_azimuth`, `route.add_gr`, `route.add_spot`, `route.mode`, `route.loop`, `route.reverse`, `route.remove`, `route.options`, `route.result`, `route.analyse`, `route.clear`.
- **Grand jeu** : `game.add`, `game.steps`, `game.reveal`, `game.remove`.
- **Renseignements** : `info.gr`, `info.poi`, `info.sun`.
- **Carte** : `view.place`, `view.center`, `view.scale`, `view.fit`, `map.base`, `map.layers`, `map.grid`.
- **Sortie** : `print.open`, `share.link`, `embed.spec` (carte à montrer dans un artefact).
`route.analyse` donne distance, dénivelé, durée, heure d'arrivée et marge avant le coucher du soleil. Voir aussi la fiche comp-grand-jeu-preparation.

## Montrer une carte sur mesure dans ChatGDB
1. Poser les tracés et éléments par commandes, puis régler l'échelle (`view.scale`) et le fond (`map.base`).
2. `embed.spec` renvoie une vue partielle (carte, couleurs, légende, profil) à recopier telle quelle : elle s'affiche en lecture seule.
3. Pour un document imprimé à l'échelle, utiliser `print.open`.
Un artefact HTML isolé ne peut pas charger les cartes IGN : seule ScoutMap le peut.

## Où est quoi dans le dépôt ScoutMap
`README.md`, `docs/guide.md` (mode d'emploi), `docs/ARCHITECTURE.md`, `docs/DIRECT.md` (partage), `docs/ANDROID.md`, `CHANGELOG.md`. Le moteur est dans `src/app/*.js` ; `js/app.js` est généré, ne pas le lire en entier. Modules : `js/game.js` (grand jeu), `js/doc.js` (impression), `js/live.js` et `js/appel.js` (partage, appels), `js/offline.js` (hors connexion), `js/ciel.js` (météo et ciel).

## Limites
- Itinéraires à pied seulement. Les routes nationales sont signalées, pas exclues.
- Dénivelé et temps de marche sont des estimations. Nature du parcours : indicative.
- Les fonds libres (OpenStreetMap et autres) ne s'enregistrent pas hors connexion et ne s'impriment pas en série.
- La convergence des méridiens est ignorée dans les azimuts.

## Questions auxquelles la fiche répond
- Comment préparer et imprimer un itinéraire de raid avec feuille de route ?
- Comment imprimer une carte au 1 : 25 000 sur plusieurs feuilles A4 ?
- Comment utiliser la carte sans réseau, sur Android ou iPhone ?
- Comment partager ma position ou appeler les autres chefs ?
- Comment faire une carte de grand jeu ou une épreuve d'azimuts ?
- Comment importer ou exporter un GPX ?
- Quels liens ouvrent une carte déjà préparée ?

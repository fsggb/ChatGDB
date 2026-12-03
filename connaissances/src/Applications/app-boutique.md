---
id: app-boutique
titre: Boutique GDB, la boutique en ligne de la fédération
theme: Applications
type: application
sources:
  - titre: Boutique GDB (site public)
    url: https://boutique.fsggb.fr/
  - titre: Base de connaissances interne de la boutique (assistant vendeur de la boutique), transférée le 03/12/2026
mots_cles: boutique, Boutique GDB, uniforme, insigne, écusson, foulard, accessoire, catalogue, panier, commande, paiement, HelloAsso, virement, statut, livraison, Mondial Relay, rupture de stock, ça m'intéresse, groupe, unité, profil, avis, uniforme interactif, visite guidée, partenaire
liens: applications-panorama, app-boutique-vendeur, app-chatgdb
resume: Boutique GDB (https://boutique.fsggb.fr/) est la boutique en ligne de la Fédération des Scouts et Guides Godefroy de Bouillon qui vend uniformes, insignes et accessoires scouts. La fiche décrit l'expérience client : catalogue et fiches produit (y compris les liens vers des boutiques partenaires), choix du groupe et de l'unité, panier et paiement (carte via HelloAsso ou virement), cycle de vie d'une commande, ruptures de stock, l'uniforme interactif, et renvoie vers app-boutique-vendeur pour la console vendeur/administrateur.
---

## À quoi sert Boutique GDB
Boutique GDB (https://boutique.fsggb.fr/) vend en ligne les uniformes, insignes, foulards et accessoires de la Fédération des Scouts et Guides Godefroy de Bouillon. C'est un site à part, distinct du portail ScoutHub (il n'est pas servi sous fsggb.github.io/ScoutHub), mais ScoutHub y renvoie par une tuile « Boutique GDB ». Certains articles du catalogue ne sont pas vendus directement : ce sont des liens vers des boutiques partenaires (Carrick, Décathlon…) choisis par un vendeur ; le client y est alors renvoyé, et ces articles ne sont jamais affichés comme en rupture de stock.

## Choisir son groupe et son unité
À la première connexion, une fenêtre rapide propose de choisir son groupe, son unité et, en option, d'autres groupes ou unités (utile pour plusieurs enfants ou plusieurs unités suivies). Ce choix est gardé à la fois dans le navigateur et sur le compte client, donc retrouvé sur un autre appareil ; il prend le pas sur la déduction automatique faite à partir de l'annuaire de la fédération ou de l'adresse e-mail. Modifiable à tout moment dans « Mon compte ». Les articles correspondant à la sélection remontent en tête du catalogue ; les autres restent visibles.

## L'uniforme interactif
Des silhouettes cliquables (Scout/Routier, Guide/Guide aînée, Louveteau, Louvette/Jeannette) permettent de repérer chaque pièce de la tenue et d'ouvrir directement l'article de la boutique correspondant, ou la page d'une boutique partenaire. Un filtre par silhouette et par carte de France aide à retrouver la bonne pièce. Le bouton « Tout voir » (sous la silhouette) lance une visite guidée qui fait défiler automatiquement toutes les pièces de la tenue de la tête aux pieds : une barre sous l'en-tête (jamais devant la silhouette) permet de mettre en pause, reprendre, régler la vitesse (0,5× à 3×, mémorisée) ou quitter ; au clavier, espace met en pause, les flèches passent à la pièce précédente/suivante, Échap quitte. Les pièces associées à chaque silhouette viennent du tableur fédéral « Uniforme GdB », relu chaque lundi.

## Rupture de stock et « Ça m'intéresse »
Un article épuisé reste visible dans le catalogue, grisé, repoussé en fin de liste, avec la mention « Rupture de stock – bientôt disponible ». Sur sa fiche, un client connecté peut cliquer « Ça m'intéresse » : une demande est enregistrée (une par personne et par variante) et il sera prévenu au retour en stock. Si la rupture est constatée après une commande déjà payée, aucun avoir n'est créé automatiquement : le vendeur prévient le client, qui choisit remboursement, avoir ou envoi différé après réapprovisionnement, et le vendeur exécute ce choix.

## Suivre sa commande : statuts et paiement
Une commande suit deux cycles indépendants :
- **Traitement** : À traiter → En préparation → Expédiée → Livrée (ou Annulée). Passer à Expédiée déclenche par défaut un e-mail de suivi au client et prépare la demande d'avis après livraison.
- **Paiement** : En attente de paiement (carte via HelloAsso, ou virement bancaire), puis Paiement reçu, ou Expirée si la commande n'a jamais été payée dans un délai de quelques heures (le stock réservé est alors restitué automatiquement). Un virement se confirme manuellement par le vendeur à réception. Les références commençant par `TEST-` sont des commandes de démonstration, sans aucun effet sur le stock réel ni les statistiques.

## Livraison
La livraison passe par Mondial Relay (point relais) ou un autre mode selon ce que le vendeur a configuré ; les frais de port se recalculent avec le panier. Un avis de livraison est demandé après réception.

## Pour aller plus loin
- Côté vendeur et administrateur (console de gestion du catalogue, des commandes, des stocks, et l'assistant ChatGDB intégré) : voir **app-boutique-vendeur**.
- Pour la connexion unifiée de l'intranet et les autres applications de la fédération : voir **applications-panorama**.

## Questions auxquelles la fiche répond
- Qu'est-ce que Boutique GDB et que peut-on y acheter ?
- Comment choisir son groupe ou son unité sur la boutique ?
- Comment fonctionne l'uniforme interactif et la visite guidée côté client ?
- Que se passe-t-il quand un article est en rupture de stock ? Comment être prévenu de son retour ?
- Quels sont les statuts d'une commande et du paiement ? Que veut dire une commande « Expirée » ou « TEST- » ?
- Comment est livrée une commande ?

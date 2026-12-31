---
id: app-scouthub-acces-chef
titre: Accès chef sur l'intranet (« ACCÈS CHEFS », profils, groupes, unités, partage aux assistants)
theme: Applications
type: application
sources:
  - titre: Intranet - docs/architecture-cible.md
    url: https://github.com/fsggb/intranet
mots_cles: accès chef, accès chefs, espace chef, nouveau chef, je ne vois pas mon unité, pas les droits, chef d'unité, chef de groupe, équipe nationale, administrateur, profil, rôle, groupe, unité, feuille Groupes et unités, adresse personnelle, adresse officielle, partage aux assistants, assistant, inscriptions, simulation, connexion, droits, intranet
liens: doc-tuto-installer-acces-chef-android, doc-tuto-ouvrir-agenda-unite, app-scouthub, app-intranet-connexion, app-intranet-inscriptions, app-intranet-compte, app-chatgdb, applications-panorama
resume: Explique comment un chef obtient ses droits sur l'intranet : la feuille « Groupes et unités » fixe le groupe, l'unité et le profil de chacun, l'accès vaut pour l'adresse officielle comme pour l'adresse personnelle listée, la portée des données d'inscription suit le profil (unité, groupe ou fédération), et un chef peut partager un accès à un assistant, par personne, avec une date de fin.
---

## Accès chef : ce que l’expression veut dire
« Accès chef » désigne trois choses liées :
1. **Les droits d'un chef sur l'intranet.** C'est le sens courant. En haut de la page, à côté du logo, une mention rappelle le niveau de la personne connectée : **ACCÈS MEMBRE**, **ACCÈS FAMILLE** (parents), **ACCÈS CHEFS** (chef d'unité, chef de groupe, équipe nationale) ou **ACCÈS ADMIN**.
2. **L'application Android « Accès chefs »**, pour avoir les documents de son unité sur le téléphone : tutoriel dans Documentation › Tutos (fiche doc-tuto-installer-acces-chef-android).
3. **Le type « ACCES CHEF » des tutoriels** : vidéos réservées aux chefs, par exemple ouvrir l'agenda de son unité (fiche doc-tuto-ouvrir-agenda-unite).

## Principe
Les droits d'un chef viennent de la feuille **« Groupes et unités »** du classeur de la fédération, pas d'un réglage fait à la main sur son compte. Chaque ligne donne un groupe, une unité, des adresses (officielle, ancienne, personnelle) et le nom de la personne. L'accès se met à jour : chaque nuit (synchronisation à 23 h UTC), à l'arrivée sur le site si la feuille a changé, ou quand l'administrateur lance « Tout synchroniser » dans Administration › Données.

## Les profils
Du plus large au plus restreint : administrateur, équipe nationale, chef de groupe, chef d'unité, parent, membre.
- **Chef d'unité** : voit les inscriptions de **son unité** ; outils et documents des chefs.
- **Chef de groupe** : voit les inscriptions de **son groupe** (toutes ses unités).
- **Équipe nationale** : outils et rubriques de la fédération, selon ce que l'administrateur a prévu.
- **Administrateur** : voit tout, modifie l'interface (mode édition) et gère les accès.
Les données sensibles (fiches de jeunes) ne sont jamais montrées à un invité, un parent ou un membre, ni hors de la portée du chef.

## Adresse officielle ou personnelle
Si l'adresse personnelle d'un chef est inscrite dans la feuille, elle ouvre **les mêmes droits** que l'adresse officielle : la connexion (Google ou code reçu par e-mail) prouve que l'adresse appartient bien à la personne. Une adresse absente de la feuille n'a que les droits d'un membre.

## Je suis chef mais je ne vois pas mon unité, ou je n'ai pas accès
1. Vérifier que son adresse figure bien dans « Groupes et unités » (orthographe, pas d'espace).
2. Lui demander de se déconnecter puis de se reconnecter avec cette adresse.
3. Si la feuille vient d'être modifiée, demander à l'administrateur de relancer la synchronisation.
Un chef ne peut pas se donner lui-même des droits : seule la feuille (ou l'administrateur) les fixe.

## Partager son accès à un assistant
Page **Partage** du menu : saisir l'adresse de la personne, choisir une durée, « Partager ».
- L'assistant se connecte avec **sa propre adresse** et voit la même chose que celui qui partage. Ne jamais lui donner son code de connexion.
- Le partage est individuel, facultatif, limité dans le temps si on le souhaite, et **non repartageable**.
- Pour l'arrêter : même page, « Mes partages », retirer. L'effet est immédiat.
- Les droits d'administrateur ne se partagent pas.

## Pour l'administrateur
- Administration › Accès : arbre groupe › unité › personne, avec adresses, profil et dernière connexion ; une fiche détaille les accès de chaque personne.
- « Voir le site comme cette personne » (simulation) montre exactement ce que verrait cette adresse, sans pouvoir rien modifier.
- « Fermer ses sessions », dans la fiche d'une personne, la déconnecte partout (appareil perdu, départ).
- Administration › Données montre qui a consulté les inscriptions, quand et combien de fiches.
- Chaque action sensible est journalisée et peut être annulée depuis l'historique.

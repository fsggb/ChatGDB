---
id: app-scouthub-acces-chef
titre: Accès des chefs sur l'intranet ScoutHub (profils, groupes, unités, partage aux assistants)
theme: Applications
type: application
sources:
  - titre: ScoutHub - CLAUDE.md et docs/architecture-cible.md
    url: https://github.com/fsggb/ScoutHub
mots_cles: accès chef, chef d'unité, chef de groupe, équipe nationale, administrateur, profil, rôle, groupe, unité, feuille Groupes et unités, adresse personnelle, adresse officielle, partage aux assistants, assistant, inscriptions, simulation, connexion, droits, intranet
liens: app-scouthub, app-chatgdb, applications-panorama
resume: Explique comment un chef obtient ses droits sur l'intranet : la feuille « Groupes et unités » fixe le groupe, l'unité et le profil de chacun, l'accès vaut pour l'adresse officielle comme pour l'adresse personnelle listée, la portée des données d'inscription suit le profil (unité, groupe ou fédération), et un chef peut partager un accès à un assistant, par personne, avec une date de fin.
---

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

## Quand un chef n'a pas accès
1. Vérifier que son adresse figure bien dans « Groupes et unités » (orthographe, pas d'espace).
2. Lui demander de se déconnecter puis de se reconnecter avec cette adresse.
3. Si la feuille vient d'être modifiée, demander à l'administrateur de relancer la synchronisation.
Un chef ne peut pas se donner lui-même des droits : seule la feuille (ou l'administrateur) les fixe.

## Partager son accès à un assistant
Un chef peut ouvrir un accès à une personne de confiance (assistant) : page **Partage**, ou onglet « Partage aux assistants » du classeur. Le partage est **individuel** (une adresse précise), **facultatif**, **limité dans le temps** (date de fin) et **non repartageable** : l'assistant ne peut pas le transmettre. Le chef peut le retirer à tout moment. L'assistant a les droits du profil indiqué, dans la portée de celui qui partage.

## Pour l'administrateur
- Administration › Accès : arbre groupe › unité › personne, avec adresses, profil et dernière connexion ; une fiche détaille les accès de chaque personne.
- « Voir le site comme cette personne » (simulation) montre exactement ce que verrait cette adresse, sans pouvoir rien modifier.
- Chaque action sensible est journalisée et peut être annulée depuis l'historique.

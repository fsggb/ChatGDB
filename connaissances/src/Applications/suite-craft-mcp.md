---
id: suite-craft-mcp
titre: Pilotage des applications Craft par l'IA (serveur MCP natif, commandes dans ChatGDB)
theme: Applications
type: application
sources:
  - titre: WordCraft - serveur MCP
    url: https://github.com/storytold/wordcraft/blob/main/docs/mcp.md
  - titre: WordCraft - API de la page (window.wordcraft)
    url: https://github.com/storytold/wordcraft/blob/main/packaging/web/README.md
  - titre: ChatGDB - pilotage des applications
    url: https://github.com/fsggb/ChatGDB/blob/main/appframe.js
mots_cles: MCP, serveur MCP, Model Context Protocol, Claude, agent, pilotage, commandes natives, window.wordcraft, wordcraft-cli, Craft, Word, Excel, PowerPoint, CADCraft, Premiere, Illustrator, api_commandes, api_executer, automatisation, Claude Code, Claude Desktop, commandes, API, robot, IA, brancher Claude
liens: app-chatgdb, app-word, app-excel, app-powerpoint, app-cadcraft, app-premiere, app-illustrator, app-scouthub, applications-panorama
resume: Comment Claude pilote les applications de la suite Craft (Word, Excel, PowerPoint, CADCraft…) : dans ChatGDB par les commandes natives (même canal que le serveur MCP de chaque application), et sur ordinateur par le serveur MCP `<application>-cli mcp`.
---

## L'idée
Chaque application de la suite Craft (WordCraft, GridCraft, DeckCraft, CADCraft, FilmCraft, VectorCraft…) a un **canal de contrôle** : une liste de plusieurs centaines de commandes exactes (insérer du texte, mettre en gras, créer une feuille, tracer une ligne…), plus des méthodes pour lire l'état du document. Ce canal sert à deux choses :

1. **Le serveur MCP natif** (`<application>-cli mcp`, protocole Model Context Protocol) : sur un ordinateur où l'application est installée, Claude (Claude Code, Claude Desktop…) l'utilise comme outil.
2. **L'API de la page** (`window.wordcraft`, `window.gridcraft`, `window.deckcraft`, `window.cadcraft`…) : quand l'application tourne dans le navigateur (l'intranet), elle met ce même canal à disposition de la page. **ChatGDB l'utilise** : c'est le moyen le plus exact de faire travailler Claude dans une application, sans cliquer.

## Dans ChatGDB (rien à installer)
L'outil « application » de ChatGDB offre, en plus de la souris et du clavier, cinq actions « natives » :
| Action | Rôle | Équivalent du serveur MCP |
|---|---|---|
| `api_commandes` (avec `requete`) | liste et recherche des commandes (identifiant, libellé, paramètres) | `list_commands` |
| `api_inspecter` | état exact du document (texte, styles, feuilles, calques…) | `inspect_document`, `get_text` |
| `api_executer` (`commande`, `parametres`) | exécute une commande | `execute` |
| `api_lot` (`commandes`) | plusieurs commandes d'affilée, arrêt à la première erreur | `batch` |
| `api_requete` (`methode`, `parametres`) | méthode du canal : `ui.inspect`, `ui.render`, `ui.screenshot`, `render.page`… (seulement `engine.*`, `document.*`, `ui.*`, `render.*`) | `ui_inspect`, `render_page`, `screenshot` |

Déroulé conseillé : ouvrir l'application ; `api_inspecter` (si « aucun document ouvert » : `api_executer` `file.new`) ; `api_commandes` avec un mot-clé pour trouver la commande ; `api_executer` ou `api_lot` ; vérifier avec `api_inspecter` ou une capture. Une commande refusée ou inconnue ne change pas le document et renvoie un message d'erreur clair. Les modifications sont faites dans le document ouvert dans le volet : la personne les voit et peut annuler (Ctrl+Z).

Exemple dans Word : `file.new`, puis `text.insert` (`{"text": "Compte rendu du camp", "raw": true}`), `select.text` (`{"text": "camp"}`), `format.bold`.

## Sur un ordinateur (Claude Code, Claude Desktop)
Pour les personnes qui ont installé une application Craft sur leur ordinateur :
```
# sans fenêtre : l'agent lit seulement dans le premier dossier et écrit seulement dans le second
claude mcp add wordcraft -- /chemin/wordcraft-cli mcp --headless --automation-read-root DOSSIER --automation-write-root DOSSIER
# dans la fenêtre ouverte : les deux dossiers sont le dossier d'agent de WordCraft
claude mcp add wordcraft -- /chemin/wordcraft-cli mcp --automation-read-root ~/Documents/ArtCraft/Agents/WordCraft --automation-write-root ~/Documents/ArtCraft/Agents/WordCraft
```
Pour la fenêtre ouverte, activer d'abord dans WordCraft **Fichier > Options > Agents > « Let AI agents use this window »** (désactivé au départ). WordCraft refuse de démarrer son serveur sans les deux dossiers. L'ancienne méthode `--connect` est abandonnée dans WordCraft ; les autres applications ont des options voisines mais pas toujours identiques : lire leur documentation.

Outils proposés par WordCraft : `list_commands`, `execute`, `batch`, `new_document`, `open_document`, `save_document`, `type_text`, `select_text`, `insert_table`, `get_text`, `inspect_document`, `render_page`, `list_documents`, `screenshot`, `click`, `key`, `ui_inspect`, `agent_folders`, `parity`. Dans Claude Desktop, la configuration est `{"mcpServers": {"wordcraft": {"command": "/chemin/wordcraft-cli", "args": ["mcp", "--headless", "--automation-read-root", "/chemin/dossier", "--automation-write-root", "/chemin/dossier"]}}}`.

## Où ça marche (vérifié le 23/12/2026 dans l'intranet)
- **Commandes natives disponibles** : Word (691 commandes), Excel (414), PowerPoint (383), Illustrator (1 738), Premiere (748), After Effects (770), Pro Tools (558).
- **Partiel** : Lightroom n'a qu'une commande unique (`command`), sans liste.
- **Absent** : Acrobat (PDF), Photoshop, InDesign, Figma, Substance Painter. ChatGDB le dit et agit comme une personne (chercher, cliquer, taper, capture).
- **Dessin technique et 3D** : ces applications sont publiées sur leurs propres sites. SolidWorks (553 commandes) et SoLeadWorks (361) répondent ; l'API d'AutoCAD (CADCraft) n'est pas apparue lors du dernier essai.
- Le serveur MCP « sur ordinateur » demande l'application installée (version de bureau) ; il n'est pas disponible sur téléphone.

## Mises à jour
Les applications sont servies par l'intranet à la dernière version publiée : l'intranet compare régulièrement (toutes les 15 minutes au mieux ; le planificateur de GitHub peut les espacer) les versions des applications avec celles qu'il sert, et se redéploie quand l'une change. Les commandes natives changent donc avec l'application : `api_commandes` donne toujours la liste exacte de la version ouverte.

## Problèmes fréquents et solutions
- **« Aucun document ouvert ».** Exécuter `file.new`, ou ouvrir un fichier, avant toute autre commande.
- **Commande inconnue ou refusée.** Les identifiants changent avec les versions : chercher avec `api_commandes`. Une commande peut aussi être indisponible dans le navigateur (transcription de FilmCraft, packs de langue de WordCraft).
- **L'application n'a pas d'API.** ChatGDB passe par la souris, le clavier et les captures.
- **Le serveur MCP de WordCraft ne démarre pas.** Vérifier les deux options de dossiers et le chemin complet de `wordcraft-cli`.
- **L'agent n'atteint pas la fenêtre ouverte.** Vérifier que l'option Agents est activée et que les dossiers sont ceux de WordCraft, puis redémarrer le serveur MCP.
- **Sur téléphone.** Le serveur MCP n'y existe pas.

## Questions auxquelles la fiche répond
- Claude peut-il modifier un document Word ou un tableur directement ?
- Comment brancher Claude Code ou Claude Desktop à WordCraft ou aux autres applications Craft ?
- Qu'est-ce que le serveur MCP des applications Craft ?
- Quelles applications de la suite acceptent les commandes natives ?
- Que faire si une application n'a pas d'API de pilotage ?
- Pourquoi le serveur MCP de WordCraft refuse-t-il de démarrer ?

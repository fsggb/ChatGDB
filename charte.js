/* Charte d'utilisation de ChatGDB : à valider une fois, étape par étape, avant d'envoyer le premier message.
   CONTENU PROVISOIRE : l'administrateur doit fournir le texte définitif (ÉTAPES ci-dessous, à remplacer tel quel) ;
   la mécanique (plein écran, étapes, case à cocher obligatoire, blocage de la saisie) ne change pas.
   Changer CHARTE_VERSION fait revalider tout le monde (utile si le texte change vraiment). */
(function () {
  "use strict";
  var CHARTE_VERSION = 2;
  var CLE = "scoutgdb.charte.v" + CHARTE_VERSION;

  var ETAPES = [
    { titre: "Un outil au service du chef", texte: "ChatGDB est l'assistant IA de la fédération. Il vous aide, il ne décide ni ne rédige à votre place.",
      points: ["L'idée de départ d'un jeu, d'une veillée, d'une activité ou d'un projet doit venir de vous : ChatGDB la complète, la vérifie et la met en forme.", "Les courriers aux familles, les décisions éducatives et les comptes rendus restent votre travail de chef.", "Il peut se tromper : relisez et vérifiez toute information importante avant de la diffuser."],
      case_: "Je m'engage à rester l'auteur et le responsable de mon travail" },
    { titre: "Sécurité et responsabilité", texte: "Pour tout ce qui touche aux jeunes, la responsabilité reste entièrement la vôtre.",
      points: ["Pour un jeu, un raid ou une sortie, ChatGDB signale les distances, dénivelés et horaires de coucher du soleil : ce ne sont que des aides à la décision.", "Santé, sécurité, droit et réglementation : consultez votre responsable de groupe et les documents officiels de la fédération.", "Aucun avis de ChatGDB ne remplace une décision du chef ou de la direction."],
      case_: "J'ai compris que la décision finale m'appartient" },
    { titre: "Confidentialité et respect", texte: "Les règles de la fédération s'appliquent aussi dans cette conversation.",
      points: ["Ne saisissez aucune donnée personnelle (noms, adresses, santé, photos de jeunes) sans nécessité et sans l'accord des personnes concernées.", "Un contenu produit par l'IA et destiné à être publié doit être relu et validé par vous.", "Les conversations sont liées à votre compte : utilisez ChatGDB dans le cadre de votre mission."],
      case_: "J'accepte ces règles d'utilisation" }
  ];

  function accepte() { try { return localStorage.getItem(CLE) === "1"; } catch (e) { return false; } }
  function marquerAccepte() {
    try { localStorage.setItem(CLE, "1"); } catch (e) { /* navigateur privé : revalidation à chaque session, tant pis */ }
    // Mémorisé aussi sur le compte : plus de nouvelle validation sur un autre appareil ou un autre site de la fédération.
    try { if (window.Hub && Hub.token) Hub.call("prefEcrire", { cle: "charte_chatgdb_v2", valeur: "1" }).catch(function () {}); } catch (e) {}
  }

  var overlay = null;
  function construire(onFini) {
    var pas = 0;
    overlay = document.createElement("div");
    overlay.id = "charte-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Charte d'utilisation de ChatGDB");
    function rendre() {
      var e = ETAPES[pas], dernier = pas === ETAPES.length - 1;
      overlay.innerHTML =
        '<div class="charte-card" tabindex="-1">' +
        '<div class="charte-steps">' + ETAPES.map(function (_, i) { return '<i class="charte-dot' + (i === pas ? ' on' : i < pas ? ' done' : '') + '"></i>'; }).join("") + '</div>' +
        '<h2>' + esc(e.titre) + '</h2>' +
        '<p class="charte-txt">' + esc(e.texte) + '</p>' +
        (e.points && e.points.length ? '<ul class="charte-pts">' + e.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>' : '') +
        '<label class="charte-ck"><input type="checkbox" id="charte-ck"><span></span>' + esc(e.case_) + '</label>' +
        '<div class="charte-foot">' +
        (pas > 0 ? '<button type="button" class="btn-ghost" id="charte-retour">Retour</button>' : '<span></span>') +
        '<button type="button" class="btn-primary" id="charte-suite" disabled>' + (dernier ? "Commencer" : "Suivant") + '</button>' +
        '</div></div>';
      var ck = overlay.querySelector("#charte-ck"), bt = overlay.querySelector("#charte-suite");
      ck.addEventListener("change", function () { bt.disabled = !ck.checked; });
      bt.addEventListener("click", function () {
        if (dernier) { marquerAccepte(); fermer(); onFini(); return; }
        pas++; rendre();
      });
      var retour = overlay.querySelector("#charte-retour"); if (retour) retour.addEventListener("click", function () { pas--; rendre(); });
      overlay.querySelector(".charte-card").focus();
    }
    rendre();
    return overlay;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fermer() { if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); overlay = null; }

  // Affiche la charte si elle n'est pas déjà acceptée, puis appelle onFini() (immédiatement si déjà acceptée).
  function verifier(onFini) {
    if (accepte()) { onFini(); return; }
    var fini = false, afficher = function () { if (fini) return; fini = true; document.body.appendChild(construire(onFini)); };
    // Acceptée sur un autre appareil ou un autre site de la fédération ? Le compte s'en souvient (réponse attendue 2 s au plus).
    if (window.Hub && Hub.token && Hub.call) {
      var minuteur = setTimeout(afficher, 2000);
      Hub.call("prefs").then(function (o) {
        if (fini) return; if (o && o.prefs && o.prefs.charte_chatgdb_v2 === "1") { fini = true; clearTimeout(minuteur); try { localStorage.setItem(CLE, "1"); } catch (e) {} onFini(); } else { clearTimeout(minuteur); afficher(); }
      }).catch(function () { clearTimeout(minuteur); afficher(); });
    } else afficher();
  }
  // Présentation dans la conversation : l'assistant expose les trois parties dans son premier message, puis une seule case à cocher.
  function carte(onFini) {
    var d = document.createElement("div"); d.className = "charte-chat";
    d.innerHTML = '<p class="charte-intro"><b>Avant de commencer</b>, voici en trois points comment utiliser ChatGDB.</p>' +
      ETAPES.map(function (e, i) { return '<section class="charte-part"><h3><span>' + (i + 1) + '</span>' + esc(e.titre) + '</h3><p>' + esc(e.texte) + '</p>' +
        (e.points && e.points.length ? '<ul>' + e.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ul>' : '') + '</section>'; }).join("") +
      '<label class="charte-ck"><input type="checkbox" id="charte-ck"><span></span>J\u2019ai lu les trois points et je m\u2019engage \u00e0 les respecter</label>' +
      '<button type="button" class="btn-primary" id="charte-suite" disabled>Commencer</button>';
    var ck = d.querySelector("#charte-ck"), bt = d.querySelector("#charte-suite");
    ck.addEventListener("change", function () { bt.disabled = !ck.checked; });
    bt.addEventListener("click", function () { marquerAccepte(); onFini(); });
    return d;
  }
  // Acceptée ailleurs (compte) ? Sans rien afficher : on prévient seulement si c'est le cas.
  function synchro(siAcceptee) {
    if (accepte() || !(window.Hub && Hub.token && Hub.call)) return;
    Hub.call("prefs").then(function (o) { if (o && o.prefs && o.prefs.charte_chatgdb_v2 === "1") { try { localStorage.setItem(CLE, "1"); } catch (e) {} siAcceptee(); } }).catch(function () {});
  }
  window.GDBCharte = { accepte: accepte, verifier: verifier, carte: carte, synchro: synchro };
})();

/* Charte d'utilisation de ChatGDB : à valider une fois, avant d'envoyer le premier message.
   Trois étapes, un clic par étape (« J'ai lu et je comprends »), puis l'acceptation est mémorisée
   sur l'appareil et sur le compte. Le texte complet est dans charte.html (ouvert dans un nouvel onglet).
   Version 3 : tout le monde revalide. Changer CHARTE_VERSION (ici et dans charte.html) fait revalider tout le monde. */
(function () {
  "use strict";
  var CHARTE_VERSION = 3;
  var CLE = "scoutgdb.charte.v" + CHARTE_VERSION;
  var PREF = "charte_chatgdb_v" + CHARTE_VERSION;
  var PAGE = "charte.html";

  var ETAPES = [
    { titre: "Vous restez l’auteur",
      texte: "ChatGDB est un outil d’aide, pas un remplaçant. L’idée de départ d’un jeu, d’une veillée, d’un camp ou d’un courrier doit venir de vous : l’assistant la complète, la structure, la relit et propose des variantes. Il ne rédige pas à votre place les courriers aux familles ni les décisions éducatives. Vous restez l’auteur, et le responsable, de tout ce que vous proposez à vos jeunes. Si un contenu publié a été aidé par l’IA, dites-le simplement.",
      bouton: "J’ai lu et je comprends" },
    { titre: "Vérifier avant de décider",
      texte: "ChatGDB peut se tromper : chiffre faux, source inventée, conseil inadapté à l’âge de vos jeunes. Vérifiez les distances, les horaires, les quantités, les règles de sécurité et la réglementation (Jeunesse et Sports, accueils collectifs de mineurs) dans les documents officiels et auprès de votre responsable de groupe. Pour la santé, la sécurité ou le droit, la décision vous appartient, jamais à l’assistant. En cas de doute, demandez avant d’agir.",
      bouton: "J’ai lu et je comprends" },
    { titre: "Confidentialité et respect",
      texte: "Ne saisissez aucune donnée personnelle sur des jeunes : nom, adresse, photo, information de santé ou de situation familiale. S’il faut un exemple, inventez-le ou anonymisez-le. Respectez la vie spirituelle et les valeurs de la fédération : l’assistant ne remplace ni l’aumônier ni le projet éducatif. Les crédits sont partagés entre tous : usez-en avec mesure. Un doute, un problème ? Écrivez au service informatique.",
      bouton: "J’ai lu et je m’engage à respecter la charte" }
  ];

  function accepte() { try { return localStorage.getItem(CLE) === "1"; } catch (e) { return false; } }
  function marquerAccepte() {
    try { localStorage.setItem(CLE, "1"); } catch (e) { /* navigateur privé : revalidation à chaque session, tant pis */ }
    // Mémorisé aussi sur le compte : plus de nouvelle validation sur un autre appareil ou un autre site de la fédération.
    try { if (window.Hub && Hub.token) Hub.call("prefEcrire", { cle: PREF, valeur: "1" }).catch(function () {}); } catch (e) {}
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // Contenu d'une étape (partagé par la carte de la conversation et l'écran plein cadre).
  function etapeHTML(pas) {
    var e = ETAPES[pas], n = ETAPES.length;
    return '<div class="charte-top"><span class="charte-count">Étape ' + (pas + 1) + ' sur ' + n + '</span>' +
      '<span class="charte-steps" aria-hidden="true">' + ETAPES.map(function (_, i) { return '<i class="charte-dot' + (i === pas ? ' on' : i < pas ? ' done' : '') + '"></i>'; }).join("") + '</span></div>' +
      '<h3 class="charte-h" tabindex="-1">' + esc(e.titre) + '</h3>' +
      '<p class="charte-txt">' + esc(e.texte) + '</p>' +
      '<div class="charte-foot">' +
      '<button type="button" class="charte-btn" id="charte-suite">' + esc(e.bouton) + '</button>' +
      (pas > 0 ? '<button type="button" class="charte-prev" id="charte-retour">Précédent</button>' : '') +
      '</div>' +
      '<a class="charte-full" href="' + PAGE + '" target="_blank" rel="noopener">Lire la charte complète <span aria-hidden="true">↗</span></a>';
  }
  // Monte l'assistant d'étapes dans le conteneur d.
  function monter(d, onFini) {
    var pas = 0;
    function rendre(focus) {
      d.innerHTML = etapeHTML(pas);
      d.querySelector("#charte-suite").addEventListener("click", function () {
        if (pas === ETAPES.length - 1) { marquerAccepte(); onFini(); return; }
        pas++; rendre(true);
      });
      var r = d.querySelector("#charte-retour"); if (r) r.addEventListener("click", function () { pas--; rendre(true); });
      if (focus) { try { d.querySelector("#charte-suite").focus({ preventScroll: true }); } catch (e) {} }
    }
    rendre(false);
  }

  // Présentation dans la conversation : une étape à la fois, dans une carte.
  function carte(onFini) {
    var d = document.createElement("div"); d.className = "charte-chat";
    d.setAttribute("role", "group"); d.setAttribute("aria-label", "Charte d’utilisation de ChatGDB");
    var intro = document.createElement("p"); intro.className = "charte-intro";
    intro.innerHTML = '<b>Avant de commencer</b>, trois règles simples pour bien utiliser ChatGDB.';
    var corps = document.createElement("div"); corps.className = "charte-body"; corps.setAttribute("aria-live", "polite");
    d.appendChild(intro); d.appendChild(corps);
    monter(corps, onFini);
    return d;
  }

  // Écran plein cadre (non utilisé par défaut ; gardé pour un usage éventuel).
  var overlay = null;
  function fermer() { if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); overlay = null; }
  function construire(onFini) {
    overlay = document.createElement("div"); overlay.id = "charte-overlay";
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true"); overlay.setAttribute("aria-label", "Charte d’utilisation de ChatGDB");
    var c = document.createElement("div"); c.className = "charte-card"; overlay.appendChild(c);
    monter(c, function () { fermer(); onFini(); });
    return overlay;
  }
  // Acceptée sur un autre appareil ou un autre site de la fédération ? Le compte s'en souvient.
  function acceptee(o) { return !!(o && o.prefs && o.prefs[PREF] === "1"); }
  function verifier(onFini) {
    if (accepte()) { onFini(); return; }
    var fini = false, afficher = function () { if (fini) return; fini = true; document.body.appendChild(construire(onFini)); };
    if (window.Hub && Hub.token && Hub.call) {
      var minuteur = setTimeout(afficher, 2000);
      Hub.call("prefs").then(function (o) {
        if (fini) return; clearTimeout(minuteur);
        if (acceptee(o)) { fini = true; try { localStorage.setItem(CLE, "1"); } catch (e) {} onFini(); } else afficher();
      }).catch(function () { clearTimeout(minuteur); afficher(); });
    } else afficher();
  }
  // Acceptée ailleurs (compte) ? Sans rien afficher : on prévient seulement si c'est le cas.
  function synchro(siAcceptee) {
    if (accepte() || !(window.Hub && Hub.token && Hub.call)) return;
    Hub.call("prefs").then(function (o) { if (acceptee(o)) { try { localStorage.setItem(CLE, "1"); } catch (e) {} siAcceptee(); } }).catch(function () {});
  }
  window.GDBCharte = { accepte: accepte, verifier: verifier, carte: carte, synchro: synchro };
})();

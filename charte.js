/* Charte d'utilisation de ChatGDB : à signer UNE SEULE FOIS par personne, avant d'envoyer le premier message.
   Deux façons, au choix : les trois étapes (dans la conversation), ou la charte complète (charte.html) et son bouton final, qui vaut pour tout.
   La signature est retenue sur l'appareil et sur le compte. Elle reste valable quand le texte évolue : ne JAMAIS la redemander (décision de
   l'administrateur). Les signatures des versions précédentes (« …v1 », « …v2 », « …v3 ») comptent aussi. */
(function () {
  "use strict";
  var CLE = "scoutgdb.charte", PREF = "charte_chatgdb";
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

  function lire(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function qui() { try { return String((window.Hub && Hub.user && Hub.user.email) || (JSON.parse(lire("scouthub.user")) || {}).email || "").toLowerCase(); } catch (e) { return ""; } }
  // Signatures de cet appareil : { adresse: { t: date, compte: true une fois enregistrée sur le compte } }
  function signatures() { try { return JSON.parse(lire(CLE)) || {}; } catch (e) { return {}; } }
  function retenir(mail, compte) { var o = signatures(); o[mail] = { t: (o[mail] && o[mail].t) || Date.now(), compte: !!compte }; try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) { /* navigation privée : le compte s'en souvient */ } memoire[mail] = 1; }
  var memoire = {};
  function ancienne() { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^scoutgdb\.charte\.v\d+$/.test(k) && localStorage.getItem(k) === "1") return true; } } catch (e) {} return false; }
  function accepte() { var m = qui(); return !!(signatures()[m] || memoire[m]) || ancienne(); }
  // Service d'identité, avec ou sans le script du portail (charte.html ne le charge pas).
  function serveur(chemin, corps) {
    var j = (window.Hub && Hub.token) || lire("scouthub.token"), api = window.SCOUTHUB_AUTH_API; if (!j || !api) return Promise.reject(new Error("hors connexion"));
    corps.token = j; return fetch(api + chemin, { method: "POST", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(corps) })
      .then(function (r) { return r.json(); }).then(function (o) { if (!o || !o.ok) throw new Error("refus"); return o; });
  }
  function enregistrer(mail) { return serveur("/auth/prefs/ecrire", { cle: PREF, valeur: "1" }).then(function () { if (qui() === mail) retenir(mail, true); }).catch(function () { /* réessayé à la prochaine ouverture */ }); }
  function marquerAccepte() { var m = qui(); retenir(m, false); return enregistrer(m); }
  // Signée sur l'appareil mais pas encore sur le compte (réseau coupé ce jour-là) : on termine, pour ne pas la redemander ailleurs.
  (function () { var m = qui(), s = signatures()[m]; if (m && s && !s.compte) enregistrer(m); })();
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
      '<a class="charte-full" href="' + PAGE + '" target="_blank" rel="noopener">Lire et signer la charte complète, en une fois <span aria-hidden="true">↗</span></a>';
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
    intro.innerHTML = '<b>Avant de commencer</b>, trois règles simples pour bien utiliser ChatGDB. À signer une seule fois.';
    var corps = document.createElement("div"); corps.className = "charte-body"; corps.setAttribute("aria-live", "polite");
    d.appendChild(intro); d.appendChild(corps);
    monter(corps, onFini);
    // Déjà signée depuis un autre appareil ? On attend la réponse du compte (2,5 s au plus) avant de montrer les étapes.
    if (!window.Hub || !Hub.token) return d;
    d.hidden = true; var montrer = function () { d.hidden = false; }; setTimeout(montrer, 2500); compte().then(function (ok) { if (!ok) montrer(); });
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
  // Le compte se souvient-il d'une signature (toutes versions confondues) ? Une seule demande par page.
  var demande = null;
  function acceptee(o) { return Object.keys((o && o.prefs) || {}).some(function (k) { return /^charte_chatgdb(_v\d+)?$/.test(k) && o.prefs[k] === "1"; }); }
  function compte() { return demande || (demande = serveur("/auth/prefs", {}).then(function (o) { var ok = acceptee(o); if (ok) retenir(qui(), true); return ok; }).catch(function () { demande = null; return false; })); }
  function verifier(onFini) {
    if (accepte()) { onFini(); return; }
    compte().then(function (ok) { if (ok) onFini(); else document.body.appendChild(construire(onFini)); });
  }
  // Signée ailleurs : sur un autre appareil (compte), ou à l'instant dans l'onglet de la charte complète.
  function synchro(siAcceptee) {
    if (accepte()) return;
    var fini = false, faire = function () { if (!fini && accepte()) { fini = true; removeEventListener("storage", faire); removeEventListener("focus", faire); siAcceptee(); } };
    addEventListener("storage", faire); addEventListener("focus", faire); compte().then(faire);
  }
  // Bas de charte.html : un seul bouton, qui vaut signature de toute la charte.
  function pageComplete(zone) {
    var dire = function (t) { zone.innerHTML = '<p role="status"><b>' + t + '</b> Vous n’aurez plus à la signer.</p><p><a href="./">Aller à ChatGDB</a></p>'; };
    if (accepte()) { dire("Vous avez signé cette charte."); return; }
    if (!lire("scouthub.token")) { zone.innerHTML = '<p>Pour signer, <a href="./">connectez-vous à ChatGDB</a>, puis revenez sur cette page.</p>'; return; }
    zone.innerHTML = '<button type="button" class="signer">J’ai lu la charte complète et je m’engage à la respecter</button><p class="note">Une seule signature suffit : les trois étapes ne vous seront pas demandées.</p>';
    zone.querySelector("button").addEventListener("click", function () { marquerAccepte(); dire("Merci, c’est signé."); });
    compte().then(function (ok) { if (ok) dire("Vous avez signé cette charte."); });
  }
  window.GDBCharte = { accepte: accepte, verifier: verifier, carte: carte, synchro: synchro, pageComplete: pageComplete };
})();

// ChatGDB, page à part entière du portail ScoutHub.
// Quand la page n'est pas dans un cadre (voir le script du <head> de index.html : classe « portail » sur <html>), elle pose elle-même
// l'en-tête, le fil d'Ariane, le menu latéral (ordinateur) et la barre d'onglets (téléphone) du portail, avec les fonctions de
// /ScoutHub/common.js (Hub.renderBar, Hub.renderTabs) et le style de /ScoutHub/hub.css. Aucun fichier de ScoutHub n'est modifié.
//
// Les pages du portail construisent leurs liens avec des adresses relatives (« compte.html », « assets/fsggb.png »), vraies depuis
// la racine du portail mais pas depuis /ChatGDB/ : on les rend absolues au moment où elles entrent dans la page (ancrer).
(() => {
  "use strict";
  const html = document.documentElement;
  if (!html.classList.contains("portail") || !window.Hub) return;

  const RACINE = new URL(Hub.root || "/ScoutHub/", location.href);          // https://…/ScoutHub/ (sur l'intranet, /ScoutHub/x = /x)
  const ICI = new URL("./", location.href);                                  // https://…/ChatGDB/
  const RELATIF = /^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i;                       // déjà absolue, ancre ou requête : on n'y touche pas

  // ---------- adresses du portail ----------
  const absolue = rel => {
    let u; try { u = new URL(rel, RACINE); } catch { return rel; }
    // L'onglet « ChatGDB » du portail pointe vers chatgdb.html (ancienne page à cadre) : ici, c'est cette page elle-même.
    if (u.origin === RACINE.origin && u.pathname === RACINE.pathname + "chatgdb.html") return ICI.href;
    return u.href;
  };
  const ancrerNoeud = n => {
    if (n.nodeType !== 1 || n.closest("#app, #guest, dialog")) return;
    const liens = n.matches("a[href],img[src]") ? [n] : [];
    n.querySelectorAll("a[href],img[src]").forEach(x => liens.push(x));
    liens.forEach(x => {
      if (x.closest("#app, #guest, dialog")) return;                                // ce qui appartient à ChatGDB garde ses adresses
      const att = x.tagName === "A" ? "href" : "src", v = x.getAttribute(att);
      if (v && !RELATIF.test(v)) x.setAttribute(att, absolue(v));
    });
  };
  new MutationObserver(lots => lots.forEach(l => { if (!l.target.closest || !l.target.closest("#app, #guest, dialog")) l.addedNodes.forEach(ancrerNoeud); })).observe(document.body, { childList: true, subtree: true });
  // (Image de secours « assets/fsggb.png » posée par le portail après une erreur : assets/fsggb.png existe aussi dans ChatGDB, pour qu'elle ne reboucle pas.)
  // Recherche de l'en-tête, touche Entrée sans résultat : le portail ouvre « outils.html?q=… » en adresse relative.
  document.addEventListener("change", e => {
    const c = e.target;
    if (!c || !c.classList || !c.classList.contains("tb-search") || Hub.onSearch) return;
    e.stopImmediatePropagation();
    const v = c.value.trim(); if (v) location.href = new URL("outils.html?q=" + encodeURIComponent(v), RACINE).href;
  }, true);

  // ---------- en-tête, menu latéral, onglets ----------
  let barre = document.getElementById("bar");
  if (!barre) { barre = document.createElement("header"); barre.id = "bar"; barre.className = "topbar"; document.body.prepend(barre); }
  const habiller = user => {
    if (!user) return;
    Hub.renderBar(user, "ChatGDB");
    Hub.renderTabs("chatgdb", user);
    ancrerNoeud(document.body);
  };
  habiller(Hub.cachedUser());
  // chatgdb.js appelle cette fonction quand le serveur confirme le profil (rôle changé, compte retiré…).
  window.GDBPortail = { actualiser: habiller, racine: RACINE.href };

  // ---------- téléphone : clavier ouvert = onglets du bas rangés, la zone de saisie garde toute la place ----------
  // (sans clavier à l'écran, les onglets restent toujours visibles, même si le curseur est dans la zone de saisie)
  const tel = matchMedia("(max-width:879px)"), vv = window.visualViewport;
  let base = innerHeight;
  const suivreClavier = () => {
    const champ = document.activeElement, saisie = !!champ && /^(TEXTAREA|INPUT)$/.test(champ.tagName) && !!champ.closest("#app");
    const vh = vv ? vv.height : innerHeight;
    if (!saisie) base = Math.max(innerHeight, vh);
    const clavier = tel.matches && saisie && base - Math.min(innerHeight, vh) > 120;
    html.classList.toggle("clavier", clavier);
    // Safari iOS ne rétrécit pas la page quand le clavier s'ouvre : on suit la zone réellement visible.
    const ios = clavier && vv && vv.scale <= 1.01 && innerHeight - vh > 40;
    html.style.setProperty("--haut", ios ? vh + "px" : ""); if (ios) scrollTo(0, 0);
  };
  ["focusin", "focusout", "resize"].forEach(t => addEventListener(t, () => setTimeout(suivreClavier, 60)));
  if (vv) { vv.addEventListener("resize", suivreClavier); vv.addEventListener("scroll", suivreClavier); }
})();

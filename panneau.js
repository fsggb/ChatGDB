// Panneau latéral ChatGDB pour les pages de l'intranet réservées à l'administrateur (sauf ChatGDB lui-même).
// À inclure par <script src="/ChatGDB/panneau.js" data-contexte="outils"></script> après config.js et common.js.
// Un bouton flottant ouvre ChatGDB dans un volet à droite (la page de ChatGDB dans un cadre, même site, même connexion).
// Le cadre est nécessaire : en mode panneau, ChatGDB agit directement sur la page qui l'entoure (lire, cliquer, saisir, capture : voir
// appframe.js), ce qui n'est pas possible depuis une page ouverte à la place de celle-ci. Le contexte transmis est une valeur fixe
// de la liste de ChatGDB (jamais du texte libre).
//
// Fiabilité : le bouton existe sur tous les écrans (sur téléphone il se pose au-dessus de la barre d'onglets, le volet prend alors tout
// l'écran) ; le rôle administrateur est lu sur le vrai profil même pendant une simulation « voir comme » ; si ChatGDB ne répond pas dans
// les 12 secondes, le volet l'indique et propose de réessayer ou d'ouvrir ChatGDB en pleine page.
(() => {
  "use strict";
  const script = document.currentScript;
  if (!script || window.top !== window) return;
  // Le vrai profil (pas celui d'une simulation) : la page elle-même vérifie le rôle auprès du serveur ; le panneau n'est qu'une commodité.
  let user = null;
  try { user = JSON.parse(localStorage.getItem("scouthub.user") || "null"); } catch { /* ignoré */ }
  if (!user) { try { user = window.Hub && Hub.cachedUser(); } catch { /* ignoré */ } }
  if (!user || user.role !== "admin") return;

  const contexte = /^[a-z]{3,20}$/.test(script.dataset.contexte || "") ? script.dataset.contexte : "";
  const base = new URL("./", script.src);
  const adresse = (panneau) => new URL("index.html" + (panneau ? "?panneau=1" + (contexte ? "&contexte=" + contexte : "") : ""), base).href;
  const CLE = "scouthub.panneau.ouvert", LARGE = 1180, TEL = "(max-width:879px)";
  const lire = () => { try { return sessionStorage.getItem(CLE) === "1"; } catch { return false; } };
  const ecrire = v => { try { sessionStorage.setItem(CLE, v ? "1" : "0"); } catch { /* ignoré */ } };
  const tel = () => window.matchMedia && matchMedia(TEL).matches;

  const style = document.createElement("style");
  style.textContent = `
  .pc-bouton{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:8px;border:0;border-radius:99px;background:#000761;color:#fff;font:600 14px/1 system-ui,sans-serif;padding:11px 16px 11px 12px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.28);transition:transform .1s,box-shadow .15s}
  .pc-bouton:hover{box-shadow:0 6px 20px rgba(0,0,0,.34)}.pc-bouton:active{transform:translateY(1px)}
  .pc-bouton img{width:22px;height:22px;border-radius:6px;background:#fff;object-fit:contain}
  .pc-bouton:focus-visible,.pc-volet button:focus-visible,.pc-volet a:focus-visible{outline:3px solid #c6a24e;outline-offset:2px}
  .pc-volet{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);z-index:2147483001;display:flex;flex-direction:column;background:#fff;border-left:1px solid #c9cfe0;box-shadow:-6px 0 24px rgba(0,0,0,.18);transform:translateX(102%);visibility:hidden;transition:transform .22s ease,visibility 0s .22s}
  .pc-volet.ouvert{transform:none;visibility:visible;transition:transform .22s ease,visibility 0s}
  .pc-volet header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px 8px 14px;background:#000761;color:#fff;font:600 14px/1.2 system-ui,sans-serif}
  .pc-volet header button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:8px;font:inherit;padding:7px 12px;cursor:pointer}.pc-volet header button:hover{background:rgba(255,255,255,.24)}
  .pc-corps{position:relative;flex:1;min-height:0;display:flex}
  .pc-volet iframe{flex:1;width:100%;border:0;background:#fff}
  .pc-etat{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;background:#fff;color:#0a0c25;font:15px/1.45 system-ui,sans-serif}
  .pc-etat[hidden]{display:none}
  .pc-etat .pc-rond{width:28px;height:28px;border-radius:50%;border:3px solid #e7e4dc;border-top-color:#000761;animation:pc-tourne .9s linear infinite}
  .pc-etat .pc-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .pc-etat button,.pc-etat a{border:1px solid #000761;background:#000761;color:#fff;border-radius:10px;padding:9px 16px;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;text-decoration:none}
  .pc-etat a{background:#fff;color:#000761}
  @keyframes pc-tourne{to{transform:rotate(360deg)}}
  @media (min-width:${LARGE}px){body.pc-ouvert{padding-right:440px!important}body.pc-ouvert .pc-bouton{display:none}}
  @media ${TEL}{.pc-volet{width:100vw;border-left:0}}
  @media (prefers-color-scheme:dark){.pc-volet{background:#0f1524;border-left-color:#2a3550}.pc-volet iframe,.pc-etat{background:#0f1524;color:#ecedf7}.pc-etat a{background:transparent;color:#e4c04a;border-color:#e4c04a}.pc-etat button{background:#c6a24e;border-color:#c6a24e;color:#1a1500}}
  @media (prefers-reduced-motion:reduce){.pc-volet,.pc-volet.ouvert,.pc-bouton{transition:none}.pc-etat .pc-rond{animation-duration:2.4s}}`;
  document.head.append(style);

  const bouton = document.createElement("button");
  bouton.type = "button"; bouton.className = "pc-bouton"; bouton.setAttribute("aria-haspopup", "dialog"); bouton.setAttribute("aria-expanded", "false");
  bouton.setAttribute("aria-label", "Ouvrir l’assistant ChatGDB");
  const icone = document.createElement("img"); icone.src = new URL("assets/ChatGDB-petit.png", base).href; icone.alt = "";
  bouton.append(icone, document.createTextNode("ChatGDB"));

  const volet = document.createElement("aside");
  volet.className = "pc-volet"; volet.setAttribute("role", "complementary"); volet.setAttribute("aria-label", "Assistant ChatGDB");
  const entete = document.createElement("header");
  const titre = document.createElement("span"); titre.textContent = "ChatGDB";
  const fermer = document.createElement("button"); fermer.type = "button"; fermer.textContent = "Fermer"; fermer.setAttribute("aria-label", "Fermer le panneau ChatGDB");
  entete.append(titre, fermer);
  const corps = document.createElement("div"); corps.className = "pc-corps";
  const etat = document.createElement("div"); etat.className = "pc-etat"; etat.setAttribute("role", "status");
  corps.append(etat); volet.append(entete, corps);
  document.body.append(volet, bouton);

  // Sur téléphone, le bouton se pose juste au-dessus de la barre d'onglets du portail (sans la masquer).
  const placer = () => {
    const onglets = document.querySelector(".bottom-tabs");
    const h = onglets && getComputedStyle(onglets).display !== "none" ? onglets.offsetHeight : 0;
    bouton.style.bottom = (h + 14) + "px"; bouton.style.right = "14px";
  };
  placer(); addEventListener("resize", placer);
  if (window.ResizeObserver) { const suivre = () => { const o = document.querySelector(".bottom-tabs"); if (o) new ResizeObserver(placer).observe(o); }; suivre(); setTimeout(() => { suivre(); placer(); }, 800); }

  let cadre = null, minuteur = 0, pret = false;
  const montrer = (html) => { etat.hidden = false; etat.textContent = ""; etat.append(...html); };
  function chargement() {
    const rond = document.createElement("div"); rond.className = "pc-rond"; rond.setAttribute("aria-hidden", "true");
    const t = document.createElement("div"); t.textContent = "Ouverture de ChatGDB…";
    montrer([rond, t]);
  }
  function echec() {
    const t = document.createElement("div"); t.textContent = "ChatGDB ne répond pas. Vérifiez votre connexion, puis réessayez.";
    const actions = document.createElement("div"); actions.className = "pc-actions";
    const r = document.createElement("button"); r.type = "button"; r.textContent = "Réessayer"; r.onclick = () => charger(true);
    const l = document.createElement("a"); l.href = new URL("index.html", base).href; l.textContent = "Ouvrir ChatGDB en pleine page";
    actions.append(r, l); montrer([t, actions]);
  }
  function pretALire() {
    if (pret) return; pret = true; clearTimeout(minuteur); etat.hidden = true;
    if (volet.classList.contains("ouvert")) { try { const c = cadre.contentWindow.document.getElementById("input"); if (c && !tel()) c.focus(); } catch { /* ignoré */ } }
  }
  function charger(force) {
    if (cadre && !force) return;
    if (cadre) cadre.remove();
    pret = false; chargement();
    cadre = document.createElement("iframe"); cadre.title = "ChatGDB"; cadre.allow = "clipboard-write; microphone";
    cadre.addEventListener("load", () => setTimeout(() => {                 // le signal « prêt » de la page arrive en général avant
      let page = false; try { page = !!cadre.contentDocument.getElementById("app"); } catch { /* page d'erreur du navigateur : autre origine */ }
      if (page) pretALire(); else { clearTimeout(minuteur); echec(); }
    }, 400));
    cadre.src = adresse(true);
    corps.append(cadre);
    clearTimeout(minuteur); minuteur = setTimeout(() => { if (!pret) echec(); }, 12000);
  }
  // ChatGDB prévient la page hôte quand il est prêt (chatgdb.js, mode panneau).
  addEventListener("message", e => { if (e.origin === location.origin && e.data && e.data.type === "chatgdb-panneau:pret" && cadre && e.source === cadre.contentWindow) pretALire(); });

  function afficher(ouvrir, rendreFocus) {
    if (ouvrir) charger(false);
    volet.classList.toggle("ouvert", ouvrir); document.body.classList.toggle("pc-ouvert", ouvrir);
    bouton.setAttribute("aria-expanded", String(ouvrir)); ecrire(ouvrir);
    if (ouvrir) { if (pret) pretALire(); else fermer.focus({ preventScroll: true }); }
    else if (rendreFocus) bouton.focus({ preventScroll: true });
  }
  bouton.onclick = () => afficher(true);
  fermer.onclick = () => afficher(false, true);
  // Échap referme le volet quand il recouvre la page (écran étroit) ; à côté de la page, on ne vole pas la touche à la page.
  document.addEventListener("keydown", e => { if (e.key === "Escape" && volet.classList.contains("ouvert") && innerWidth < LARGE && !document.querySelector("dialog[open]")) afficher(false, true); });
  if (lire()) afficher(true);
})();

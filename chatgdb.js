// ChatGDB : assistant IA de la fédération, en pleine page.
// La page appelle Claude à travers le relais de l'intranet (cloudflare/src/index.js, /chat) avec un jeton de 15 minutes ; la clé reste sur le serveur.
// Session et appels aux serveurs : noyau.js de l'intranet, par Hub.
// Tant que le serveur ne l'ouvre pas pour ce compte, l'interface reste complète mais l'envoi est refusé poliment.
(async () => {
  "use strict";
  const { $ } = Hub;
  const CFG = Object.assign({ live: false, windowHours: 5, windowCredits: 100, weekCredits: 300 }, window.SCOUTHUB_CHATGDB || {});
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  // ---------- utilisateur ----------
  const user = Hub.cachedUser() || (Hub.token ? await Hub.requireUser() : null);
  // Même réglage que les autres applications de la fédération (« fsggb.theme » : light, dark ou auto)
  const themeCommun = () => { let c = ""; try { c = localStorage.getItem("fsggb.theme") || ""; } catch (e) { /* stockage bloqué */ } return c === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : c; };
  if (!user) { $("guest").dataset.theme = themeCommun() || "light"; $("guest").hidden = false; return; }
  Hub.call("me").then(o => { Hub.user = o.user; Hub.cacheUser(o.user); if (window.GDBPortail) GDBPortail.actualiser(o.user); if (/[?&]reglages=1/.test(location.search)) { document.documentElement.classList.add("reglages-seuls"); setTimeout(() => openSettings("general"), 350); } }).catch(() => {});   // session finie : Hub.call ramène à la connexion ; simple coupure : on reste
  const app = $("app"); app.hidden = false;
  const first = (user.name || user.email.split("@")[0]).split(/[ ._-]+/)[0];
  const pretty = s => s.charAt(0).toUpperCase() + s.slice(1);
  $("me-name").textContent = user.name || pretty(user.email.split("@")[0].replace(/[._-]+/g, " "));
  $("me-role").textContent = Hub.ROLE_LABELS[user.role] || "Membre";
  $("me-avatar").textContent = first.charAt(0).toUpperCase();

  // ---------- utilitaires ----------
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ic = (n, cls = "") => `<svg class="ic ${cls}"><use href="#i-${n}"/></svg>`;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  let toastTimer = 0;
  const toast = t => { const n = $("toast"); n.textContent = t; n.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => n.hidden = true, 2600); };
  const copy = async t => { try { await navigator.clipboard.writeText(t); } catch { const a = el("textarea", { value: t }); document.body.append(a); a.select(); try { document.execCommand("copy"); } catch {} a.remove(); } toast("Copié dans le presse-papiers."); };
  const download = (name, text, mime) => { const a = el("a", { href: URL.createObjectURL(new Blob([text], { type: mime + ";charset=utf-8" })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000); };
  const safeName = s => (String(s).replace(/[^\wÀ-ſ .-]+/g, "").trim() || "fichier").slice(0, 60);

  // ---------- logo ChatGDB (celui de la boutique) ----------
  // Deux tailles du même logo : normal à partir de 60 px, traits renforcés en dessous (docs/noyau.md).
  const LOGO = { uri: "assets/ChatGDB.png?v=2", petit: "assets/ChatGDB-petit.png" };

  // ---------- Markdown sûr : tout est échappé d'abord, seuls quelques motifs sont rendus ----------
  let curSources = [];
  const inline = t => {
    let h = esc(t);
    h = h.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>").replace(/~~([^~]+)~~/g, "<del>$1</del>");
    // Une image n'est chargée automatiquement que si elle vient d'un site cité en source, sans paramètres dans l'adresse : sinon une page piégée pourrait
    // faire sortir des données de la conversation par l'adresse de l'image. Dans les autres cas : simple lien, ouvert seulement si la personne clique.
    const imgOk = u => { try { const x = new URL(u.replace(/&amp;/g, "&")); return !x.search && !x.hash && /\.(png|jpe?g|gif|webp)$/i.test(x.pathname) && curSources.some(s => host(s.url) === host(u)); } catch { return false; } };
    h = h.replace(/!\[([^\]]*)\]\((https:\/\/[^\s)]+)\)/g, (m, alt, u) => imgOk(u) ? `<img class="mdimg" src="${u}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer">` : `<a href="${u}" target="_blank" rel="noopener noreferrer">${alt || "image"}</a>`);
    // Image extraite d'un document de l'intranet (extraction.js) : posée vide, puis remplie par poserImages
    h = h.replace(/!\[([^\]]*)\]\((doc:[a-z0-9_-]+)\)/g, '<img class="mdimg docimg" data-doc="$2" alt="$1">');
    h = h.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    h = h.replace(/<a href="(https:\/\/fsggb\.github\.io\/[^"]*)" target="_blank" rel="noopener noreferrer">/g, '<a class="applink" href="$1" target="_blank" rel="noopener noreferrer"><svg class="ic"><use href="#i-external"/></svg>');
    if (curSources.length) h = h.replace(/\[(\d{1,2})\](?!\()/g, (m, n) => +n >= 1 && +n <= curSources.length ? `<a class="cite" data-n="${n}" href="#" title="${esc(curSources[n - 1].title)}">${n}</a>` : m);
    return h;
  };
  function md(src) {
    const lines = String(src || "").replace(/\r/g, "").split("\n"); let out = "", i = 0;
    const cells = l => l.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
    while (i < lines.length) {
      const l = lines[i]; let m;
      if ((m = /^```\s*([\w+-]*)/.exec(l))) { const code = []; i++; while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]); i++; out += `<div class="pre"><div class="pre-h"><span>${esc(m[1] || "code")}</span><button type="button" data-copy>${ic("copy", "sm")} Copier</button></div><pre><code>${esc(code.join("\n"))}</code></pre></div>`; continue; }
      if (/^\s*\|.*\|\s*$/.test(l) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        const head = cells(l); i += 2; const rows = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
        out += "<table><thead><tr>" + head.map(h => `<th>${inline(h)}</th>`).join("") + "</tr></thead><tbody>" + rows.map(r => "<tr>" + r.map(c => `<td>${inline(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table>"; continue;
      }
      if ((m = /^(#{1,6})\s+(.*)$/.exec(l))) { const n = Math.min(5, Math.max(3, m[1].length + 2)); out += `<h${n}>${inline(m[2])}</h${n}>`; i++; continue; }
      if (/^\s*(---+|\*\*\*+)\s*$/.test(l)) { out += "<hr>"; i++; continue; }
      if (/^>\s?/.test(l)) { const q = []; while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, "")); out += `<blockquote>${md(q.join("\n"))}</blockquote>`; continue; }
      if (/^\s*([-*]|\d+[.)])\s+/.test(l)) {
        const ordered = /^\s*\d+[.)]/.test(l), items = [];
        while (i < lines.length && /^\s*([-*]|\d+[.)])\s+/.test(lines[i])) {
          const t = lines[i++].replace(/^\s*([-*]|\d+[.)])\s+/, ""), task = /^\[( |x|X)\]\s+(.*)$/.exec(t);
          items.push(task ? `<li style="list-style:none;margin-left:-1.2em">${task[1] === " " ? "☐" : "☑"} ${inline(task[2])}</li>` : `<li>${inline(t)}</li>`);
        }
        out += `<${ordered ? "ol" : "ul"}>${items.join("")}</${ordered ? "ol" : "ul"}>`; continue;
      }
      if (!l.trim()) { i++; continue; }
      const p = [lines[i++]];   // toujours au moins une ligne : un tableau en cours d'écriture (« | a | b ») ne correspond à aucun cas et bloquait la page
      while (i < lines.length && lines[i].trim() && !/^(```|#{1,6}\s|>\s?|\s*([-*]|\d+[.)])\s+|\s*\|)/.test(lines[i])) p.push(lines[i++]);
      out += `<p>${inline(p.join("\n")).replace(/\n/g, "<br>")}</p>`;
    }
    return out;
  }

  // ---------- artefacts : <artifact id="" type="" title="">…</artifact> ----------
  const GA = window.GDBApps || { names: () => [] };
  const KINDS = {
    markdown: { ico: "file", label: "Document", ext: "md", mime: "text/markdown" },
    html: { ico: "globe", label: "Page web interactive", ext: "html", mime: "text/html" },
    svg: { ico: "image", label: "Image vectorielle", ext: "svg", mime: "image/svg+xml" },
    csv: { ico: "table", label: "Tableau", ext: "csv", mime: "text/csv" },
    code: { ico: "code", label: "Code", ext: "txt", mime: "text/plain" },
    app: { ico: "layers", label: "Application de l’intranet", ext: "json", mime: "application/json" }
  };
  function parse(text, n = 0) {
    if (GA.deplier && /\[\[vue-/.test(text || "")) text = GA.deplier(text);
    const segs = []; let last = 0; const re = /<artifact\b([^>]*)>([\s\S]*?)(?:<\/artifact>|$)/g; let m;
    while ((m = re.exec(text || ""))) {
      if (m.index > last) segs.push({ t: "text", v: text.slice(last, m.index) });
      const at = {}; m[1].replace(/(\w+)="([^"]*)"/g, (_, k, v) => at[k] = v);
      const type = KINDS[at.type] ? at.type : "code";
      segs.push({ t: "art", id: at.id || "a" + (++n), type, title: at.title || KINDS[type].label, lang: at.lang || "", content: m[2].replace(/^\n/, "").replace(/\n$/, "") });
      last = re.lastIndex; if (m[0].length === 0) break;
    }
    if (last < (text || "").length) segs.push({ t: "text", v: text.slice(last) });
    return segs;
  }
  // Versions d'un artefact : celles écrites par ChatGDB, puis celles modifiées par la personne (rangées dans m.edits)
  const versionsOf = (conv, id) => { const v = []; conv.messages.forEach(m => { if (m.role !== "user") { parse(m.text).forEach(s => { if (s.t === "art" && s.id === id) { s.msg = m; v.push(s); } }); (m.edits || []).forEach(e => { if (e.id === id) v.push({ ...e, t: "art", msg: m, edited: true }); }); } }); return v; };
  const artTag = a => `<artifact id="${a.id}" type="${a.type}" title="${String(a.title).replace(/"/g, "'")}"${a.lang ? ` lang="${a.lang}"` : ""}>\n${a.content}\n</artifact>`;

  // ---------- conversation d'exemple (non stockée, lecture seule) ----------
  const EXAMPLE = { id: "exemple", title: "Exemple : préparer un week-end de troupe", example: true, updated: Infinity, messages: [
    { role: "user", text: "Prépare-moi une check-list de matériel pour un week-end de troupe, et un petit planning que je puisse cocher." },
    { role: "assistant", text: `Voici deux documents prêts à adapter. La check-list est organisée par thème ; le planning est interactif : vous pouvez cocher les créneaux réalisés.

<artifact id="checklist" type="markdown" title="Check-list de matériel : week-end de troupe">
# Check-list de matériel : week-end de troupe

## Couchage
- [ ] Sac de couchage adapté à la saison
- [ ] Tapis de sol
- [ ] Oreiller ou vêtement roulé

## Cuisine d'équipe
- [ ] Marmites et réchauds
- [ ] Bidons d'eau et pastilles de purification
- [ ] Produits de vaisselle et éponges

## Sécurité
- [ ] Trousse de premiers secours complète
- [ ] Fiches sanitaires de chaque jeune
- [ ] Téléphone chargé et numéros d'urgence

> Pensez à vérifier la météo la veille du départ.
</artifact>

<artifact id="planning" type="html" title="Planning du week-end">
<!doctype html><html lang="fr"><meta charset="utf-8"><style>
body{font-family:Georgia,serif;margin:0;padding:24px;color:#0a0c25;background:#fff}h1{font-size:22px;color:#000761;margin:0 0 4px}p{color:#6a6c79;margin:0 0 16px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #e7e4dc;padding:9px 12px;text-align:left}th{background:#faf6ea;color:#ab8b4e;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
tr.done td{color:#9a9ca8;text-decoration:line-through}input{width:18px;height:18px;accent-color:#000761}#n{margin-top:14px;font-weight:600;color:#000761}</style>
<h1>Planning du week-end</h1><p>Cochez les créneaux réalisés.</p>
<table><thead><tr><th></th><th>Horaire</th><th>Activité</th></tr></thead><tbody>
<tr><td><input type="checkbox"></td><td>Samedi 9 h</td><td>Montage du camp</td></tr>
<tr><td><input type="checkbox"></td><td>Samedi 14 h</td><td>Grand jeu en forêt</td></tr>
<tr><td><input type="checkbox"></td><td>Samedi 20 h</td><td>Veillée</td></tr>
<tr><td><input type="checkbox"></td><td>Dimanche 10 h</td><td>Messe ou temps spirituel</td></tr>
<tr><td><input type="checkbox"></td><td>Dimanche 15 h</td><td>Rangement et départ</td></tr></tbody></table>
<div id="n">0 / 5 créneaux réalisés</div>
<script>var c=document.querySelectorAll("input");c.forEach(function(i){i.onchange=function(){i.closest("tr").className=i.checked?"done":"";document.getElementById("n").textContent=document.querySelectorAll("input:checked").length+" / 5 créneaux réalisés"}})</script></html>
</artifact>

Dites-moi si vous voulez ajouter une colonne ou changer les horaires.` },
    { role: "user", text: "Ajoute une colonne « Responsable » au planning." },
    { role: "assistant", text: `C'est fait : j'ai ajouté la colonne. Elle est modifiable directement dans la page, et la version précédente reste consultable dans l'artefact.

<artifact id="planning" type="html" title="Planning du week-end (avec responsables)">
<!doctype html><html lang="fr"><meta charset="utf-8"><style>
body{font-family:Georgia,serif;margin:0;padding:24px;color:#0a0c25;background:#fff}h1{font-size:22px;color:#000761;margin:0 0 4px}p{color:#6a6c79;margin:0 0 16px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #e7e4dc;padding:9px 12px;text-align:left}th{background:#faf6ea;color:#ab8b4e;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
td[contenteditable]{background:#fffdf4}input{width:18px;height:18px;accent-color:#000761}</style>
<h1>Planning du week-end</h1><p>Cliquez dans la colonne « Responsable » pour la remplir.</p>
<table><thead><tr><th></th><th>Horaire</th><th>Activité</th><th>Responsable</th></tr></thead><tbody>
<tr><td><input type="checkbox"></td><td>Samedi 9 h</td><td>Montage du camp</td><td contenteditable></td></tr>
<tr><td><input type="checkbox"></td><td>Samedi 14 h</td><td>Grand jeu en forêt</td><td contenteditable></td></tr>
<tr><td><input type="checkbox"></td><td>Samedi 20 h</td><td>Veillée</td><td contenteditable></td></tr>
<tr><td><input type="checkbox"></td><td>Dimanche 10 h</td><td>Messe ou temps spirituel</td><td contenteditable></td></tr>
<tr><td><input type="checkbox"></td><td>Dimanche 15 h</td><td>Rangement et départ</td><td contenteditable></td></tr></tbody></table></html>
</artifact>` }
  ] };

  // ---------- état, préférences, conversations ----------
  const PREFS_KEY = "scouthub.chatgdb.prefs";
  const prefs = Object.assign({ custom: "", web: true, style: "concise", modele: "haiku", effort: "low", profondeur: "standard" }, store.get(PREFS_KEY, {}));
  prefs.modele = /sonnet/.test(prefs.modele) ? "sonnet" : "haiku";          // on retient la famille, jamais un numéro de version : le serveur fournit la dernière
  const KEY = "scouthub.chatgdb.v3:" + user.email;
  let convs = store.get(KEY, []).filter(c => c && Array.isArray(c.messages));
  convs.forEach(c => c.messages.forEach((m, i) => { if (!m.id) m.id = "m" + (c.id || "x") + "-" + i; }));
  let current = null, openArtId = null, openArtVer = 0, tab = "prev", busy = false, live = !!CFG.live, abort = null, pending = [], webOn = prefs.web;
  let isAdmin = false, view = "chat", liveSteps = [], liveId = "", activite = "en réflexion…", closedMsg = "";
  const E = window.GDBEtapes;
  const persist = () => store.set(KEY, convs.slice(0, 100));
  const uid = () => "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // ---------- fichiers joints conservés (IndexedDB) : l'IA revoit les vraies images à chaque tour ----------
  const mem = new Map();
  const idb = (() => {
    let db = null;
    const open = () => db || (db = new Promise((ok, ko) => { try { const r = indexedDB.open("chatgdb:" + user.email, 1); r.onupgradeneeded = () => r.result.createObjectStore("f", { keyPath: "k" }); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); } catch (e) { ko(e); } }));
    const run = (mode, fn) => open().then(d => new Promise((ok, ko) => { const t = d.transaction("f", mode), r = fn(t.objectStore("f")); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }));
    return {
      put: rec => { mem.set(rec.k, rec); return run("readwrite", s => s.put(rec)).catch(() => {}); },
      get: k => mem.has(k) ? Promise.resolve(mem.get(k)) : run("readonly", s => s.get(k)).catch(() => undefined),
      delConv: conv => { [...mem.keys()].forEach(k => k.startsWith(conv + "|") && mem.delete(k)); return run("readwrite", s => s.delete(IDBKeyRange.bound(conv + "|", conv + "|￿"))).catch(() => {}); },
      clear: () => { mem.clear(); return run("readwrite", s => s.clear()).catch(() => {}); }
    };
  })();
  const fkey = (conv, msg, j) => conv + "|" + msg + "|" + j;

  // ---------- images extraites des documents (extraction.js) ----------
  const X = window.GDBExtraction || null;
  const garde = conv => ({ id: conv.id, refs: conv.documents ||= {}, joint: async ref => { const [msg, j] = ref.split("/"), rec = await idb.get(fkey(conv.id, msg, j)), a = ((conv.messages.find(m => m.id === msg) || {}).atts || [])[j]; return rec && a ? { nom: a.n, ...(a.k === "image" ? { image: rec.o || "data:" + rec.m + ";base64," + rec.d } : { base64: rec.d }) } : null; }, put: (r, u) => idb.put({ k: conv.id + "|doc|" + r, u }), get: async r => ((await idb.get(conv.id + "|doc|" + r)) || {}).u });
  const IW = window.GDBImages;
  const vraiesImages = async (conv, texte) => X && conv && X.contient(texte) ? X.remplacer(texte, garde(conv)) : texte;
  function poserImages(racine, conv = current) {
    if (!X || !conv) return;
    racine.querySelectorAll("img[data-doc]:not([src])").forEach(async i => { const u = await X.image(i.dataset.doc, garde(conv)); if (u) i.src = u; else i.replaceWith(el("em", { className: "muted", textContent: "[image du document indisponible" + (i.alt ? " : " + i.alt : "") + "]" })); });
  }
  new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) poserImages(n.matches("img[data-doc]") ? n.parentNode : n); }))).observe(app, { childList: true, subtree: true });

  // ---------- thème, panneau ----------
  const setTheme = t => { app.dataset.theme = t; prefs.theme = t; store.set("scouthub.chatgdb.theme", t); $("theme").innerHTML = ic(t === "dark" ? "sun" : "moon"); $("theme").title = t === "dark" ? "Passer au thème clair" : "Passer au thème sombre"; $("m-theme").querySelector("svg").innerHTML = '<use href="#i-' + (t === "dark" ? "sun" : "moon") + '"/>'; $("m-theme-txt").textContent = t === "dark" ? "Thème clair" : "Thème sombre"; };
  const retenirTheme = () => { try { localStorage.setItem("fsggb.theme", app.dataset.theme); } catch (e) { /* stockage bloqué */ } };
  const themeVoulu = () => themeCommun() || store.get("scouthub.chatgdb.theme", "light");
  setTheme(themeVoulu()); addEventListener("storage", e => { if (e.key === "fsggb.theme") setTheme(themeVoulu()); });
  $("theme").onclick = () => { setTheme(app.dataset.theme === "dark" ? "light" : "dark"); retenirTheme(); store.set(PREFS_KEY, prefs); };
  // Téléphone et petite fenêtre (même seuil que le menu latéral du portail) : les conversations sont dans un tiroir qui glisse.
  const MOBILE = matchMedia("(max-width:879px)"), mobile = () => MOBILE.matches;
  const sideBtn = $("side-toggle");
  const setSide = (o, rendreFocus) => {
    app.dataset.side = o ? "open" : "closed"; $("scrim").hidden = !(o && mobile());
    sideBtn.setAttribute("aria-expanded", String(o)); sideBtn.setAttribute("aria-label", o ? "Masquer la liste des conversations" : "Afficher la liste des conversations");
    if (o && mobile()) setTimeout(() => { try { $("new").focus({ preventScroll: true }); } catch { /* ignoré */ } }, 60);
    else if (!o && rendreFocus) try { sideBtn.focus({ preventScroll: true }); } catch { /* ignoré */ }
  };
  app.dataset.side = mobile() ? "closed" : "open"; setSide(!mobile());
  MOBILE.addEventListener("change", e => setSide(!e.matches));
  sideBtn.onclick = () => setSide(app.dataset.side !== "open", true); $("scrim").onclick = () => setSide(false, true); $("side-close").onclick = () => setSide(false, true);
  $("new-top").onclick = () => $("new").click();
  // Glisser le tiroir vers la gauche le referme ; glisser depuis le bord gauche de l'écran l'ouvre (comme dans l'application de Claude).
  { let x0 = null, y0 = 0, ouvre = false;
    app.addEventListener("touchstart", e => { if (!mobile() || e.touches.length !== 1) return; const t = e.touches[0], r = app.getBoundingClientRect(); ouvre = app.dataset.side !== "open"; if (ouvre && t.clientX - r.left > 24) return; if (!ouvre && !t.target.closest("#side, #scrim")) return; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    app.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = Math.abs(t.clientY - y0); x0 = null; if (dy > 60 || Math.abs(dx) < 60) return; if (ouvre && dx > 0) setSide(true); else if (!ouvre && dx < 0) setSide(false); }, { passive: true }); }
  const MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent); $("nav-search").querySelector("kbd").textContent = MAC ? "⌘ K" : "Ctrl K"; $("new").querySelector("kbd").textContent = MAC ? "⇧⌘ O" : "Ctrl Maj O"; $("new-top").title = "Nouvelle conversation (" + (MAC ? "⇧⌘ O" : "Ctrl Maj O") + ")";

  // ---------- vues : conversation, artefacts, toutes les conversations ----------
  function setView(v) {
    view = v; app.dataset.view = v;
    if (v === "artifacts") $("title").textContent = "Artefacts"; else if (v === "chats") $("title").textContent = "Conversations";
    ["chat", "artifacts", "chats"].forEach(k => { $("view-" + k).hidden = k !== v; });
    $("nav-artifacts").classList.toggle("on", v === "artifacts"); $("nav-chats").classList.toggle("on", v === "chats");
    if (v !== "chat") closeArt();
    if (v === "artifacts") drawArtifacts(); if (v === "chats") drawChats();
    if (mobile()) setSide(false);
  }

  // ---------- crédits et consommation ----------
  const USD = n => (n || 0).toLocaleString("fr-FR", { minimumFractionDigits: 4, maximumFractionDigits: 4 }) + " $";
  const NUM = n => (n || 0).toLocaleString("fr-FR");
  function credits(c) {
    if (c) solde = c;
    const w = c ? c.fenetre : { max: CFG.windowCredits, utilise: 0, reste: CFG.windowCredits, renouvellement: "" };
    const k = c ? c.semaine : { max: CFG.weekCredits, utilise: 0, reste: CFG.weekCredits, renouvellement: "", bonus: 0 };
    const inf = !!(c && c.illimite);
    const fill = (bar, txt, o) => { const pct = inf ? 100 : (o.max ? Math.round(o.reste / o.max * 100) : 0); $(bar).style.width = pct + "%"; $(bar).classList.toggle("low", !inf && pct <= 15); $(txt).textContent = inf ? "Illimité" : o.reste + " / " + o.max; };
    fill("cm-bar", "cm-txt", w); fill("d-win", "d-win-txt", w); fill("d-week", "d-week-txt", k);
    $("d-hours").textContent = CFG.windowHours;
    $("d-win-reset").textContent = inf ? "Compte administrateur : aucune limite." : "Se renouvelle " + (w.renouvellement || `${CFG.windowHours} h après votre première question`);
    $("d-week-reset").textContent = inf ? "" : "Se renouvelle " + (k.renouvellement || "chaque semaine") + (k.bonus ? " · dont " + k.bonus + " crédit(s) gagnés" : "");
    const u = c && c.usage, box = $("u-me"); box.textContent = "";
    if (u) {
      [["Cette semaine", USD(u.semaine.dollars)], ["Questions (semaine)", NUM(u.semaine.appels)], ["Jetons lus", NUM(u.semaine.entree)], ["Jetons écrits", NUM(u.semaine.sortie)], ["Recherches web", NUM(u.semaine.recherches)], ["Total depuis le début", USD(u.total.dollars)]].forEach(([a, b]) => box.append(el("div", { className: "stat", innerHTML: "<b>" + esc(b) + "</b><span>" + esc(a) + "</span>" })));
      $("u-cap").textContent = inf ? "Votre usage est illimité ; il est compté ci-dessus comme celui des autres." : "Plafond : " + USD(c.plafondDollars) + " par semaine et par personne au grand maximum (crédits de base et crédits gagnés compris). Les montants sont les coûts réels facturés par l’API, estimés d’après les tarifs publics.";
    }
    refreshModelUi();
  }
  document.querySelectorAll("dialog [data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());

  // ---------- coût estimé d'une question selon les réglages (même calcul que le serveur) ----------
  // Le serveur donne la dernière version de chaque famille (nom, prix) à l'ouverture : voir majModeles
  const PRICE = { haiku: [0.10, 0.50], sonnet: [2, 10] };
  const MODELS = [["haiku", "Haiku", "Rapide et très économe"], ["sonnet", "Sonnet", "Plus fin, environ 20 fois plus de crédits"]];
  function majModeles(liste) {
    (liste || []).forEach(x => { const f = x.famille || (/^claude-([a-z]+)-/.exec(x.id || "") || [])[1], m = MODELS.find(y => y[0] === f); if (!m) return; if (x.nom) m[1] = String(x.nom); if (Array.isArray(x.prix)) PRICE[f] = x.prix; });
    [...$("set-model").options].forEach(o => { const m = MODELS.find(y => y[0] === o.value); if (m) o.textContent = m[1] + " : " + m[2].charAt(0).toLowerCase() + m[2].slice(1); });
    refreshModelUi();
  }
  const EFFORTS = [["low", "Faible"], ["medium", "Moyenne"], ["high", "Élevée"]];
  function estCredits(p = prefs, web = webOn) {
    const pr = PRICE[p.modele] || PRICE.haiku, approf = p.profondeur === "approfondie", out = { low: 700, medium: 1500, high: 3000 }[p.effort] * (approf ? 2 : 1);
    const rech = web ? (approf ? 8 : 2) : 0, pages = web ? (approf ? 4 : 1) : 0, inp = 1500 + 400 + rech * 3000 + pages * 9000;
    return Math.max(1, Math.ceil(((inp * pr[0] + out * pr[1]) / 1e6 + rech * 0.01) / 0.001 - 1e-9));
  }
  const costText = () => { const n = estCredits(); return `Une question coûte environ ${n} crédit${n > 1 ? "s" : ""} (≈ ${USD(n * 0.001)}) avec ces réglages${webOn ? ", recherche web comprise" : ""}.`; };

  // ---------- sélecteur de modèle dans la zone de saisie (comme dans Claude) ----------
  const pop = $("model-pop");
  function refreshModelUi() {
    const m = MODELS.find(x => x[0] === prefs.modele) || MODELS[0], e = EFFORTS.find(x => x[0] === prefs.effort) || EFFORTS[0];
    $("model-label").textContent = m[1] + " · " + e[1].toLowerCase();
    $("web").setAttribute("aria-pressed", String(webOn));
    const mk = (box, items, cur, onPick, row) => { box.textContent = ""; items.forEach(([v, l, d]) => { const b = el("button", { type: "button", className: "opt", role: "radio", innerHTML: "<b>" + esc(l) + "</b>" + (d ? "<small>" + esc(d) + "</small>" : "") }); b.setAttribute("aria-checked", String(v === cur)); b.onclick = () => { onPick(v); refreshModelUi(); }; box.append(b); }); };
    mk($("pop-model"), MODELS, prefs.modele, v => { prefs.modele = v; store.set(PREFS_KEY, prefs); });
    mk($("pop-effort"), EFFORTS, prefs.effort, v => { prefs.effort = v; store.set(PREFS_KEY, prefs); });
    mk($("pop-depth"), [["standard", "Standard"], ["approfondie", "Approfondie"]], prefs.profondeur, v => { prefs.profondeur = v; store.set(PREFS_KEY, prefs); });
    mk($("pop-style"), [["concise", "Courtes"], ["detail", "Détaillées"]], prefs.style, v => { prefs.style = v; store.set(PREFS_KEY, prefs); });
    $("pop-cost").textContent = costText(); $("set-cost").textContent = costText();
  }
  function togglePop() { if (!pop.hidden) { pop.hidden = true; $("model-chip").setAttribute("aria-expanded", "false"); return; } refreshModelUi(); pop.hidden = false; const r = $("model-chip").getBoundingClientRect(); pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.right - pop.offsetWidth)) + "px"; pop.style.top = Math.max(8, r.top - pop.offsetHeight - 8) + "px"; $("model-chip").setAttribute("aria-expanded", "true"); }
  $("model-chip").onclick = ev => { ev.stopPropagation(); togglePop(); };
  $("pop-settings").onclick = () => { pop.hidden = true; openSettings("modele"); };
  document.addEventListener("click", e => { if (!pop.hidden && !pop.contains(e.target)) { pop.hidden = true; $("model-chip").setAttribute("aria-expanded", "false"); } closeCtx(); if (!menu.hidden && !menu.contains(e.target) && !$("acct").contains(e.target)) closeMenu(); });

  // ---------- compte, paramètres ----------
  const menu = $("menu"), acct = $("acct");
  $("menu-name").textContent = $("me-name").textContent; $("menu-mail").textContent = user.email;
  // Pages du portail : adresses absolues (jamais relatives à /ChatGDB/, qui tomberaient sur une page introuvable)
  const PORTAIL = Hub.root && /^https?:/.test(Hub.root) ? Hub.root : new URL("/intranet/", location.origin).href;
  [["m-help", "aide.html"], ["m-account", "compte.html"], ["m-admin", "admin.html"], ["m-home", "index.html"]].forEach(([id, page]) => { $(id).href = new URL(page, PORTAIL).href; });
  const menuItems = () => [...menu.querySelectorAll("[role=menuitem]")].filter(n => !n.hidden);
  function closeMenu(rendreFocus) { if (menu.hidden) return; menu.hidden = true; acct.setAttribute("aria-expanded", "false"); if (rendreFocus) try { acct.focus(); } catch { /* ignoré */ } }
  function openMenu(focusPremier) {
    let role = ""; try { role = Hub.normRole((Hub.user || Hub.cachedUser() || user).role); } catch { /* ignoré */ }
    $("m-admin").hidden = role !== "admin";
    menu.hidden = false; acct.setAttribute("aria-expanded", "true");
    const r = acct.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(r.left, innerWidth - menu.offsetWidth - 8)) + "px"; menu.style.bottom = Math.max(8, innerHeight - r.top + 8) + "px";
    if (focusPremier) { const m = menuItems(); if (m[0]) m[0].focus(); }
  }
  acct.onclick = ev => { ev.stopPropagation(); if (menu.hidden) openMenu(ev.detail === 0); else closeMenu(); };
  menu.addEventListener("keydown", e => {
    const m = menuItems(), i = m.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); m[(i + 1) % m.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); m[(i - 1 + m.length) % m.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); m[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); m[m.length - 1].focus(); }
    else if (e.key === "Tab") closeMenu();
  });
  acct.addEventListener("keydown", e => { if (e.key === "ArrowUp" && menu.hidden) { e.preventDefault(); openMenu(true); } });
  $("m-out").onclick = () => { closeMenu(); Hub.logout(); };
  $("m-settings").onclick = () => { closeMenu(); openSettings("general"); };
  $("m-usage").onclick = () => { closeMenu(); openSettings("usage"); };
  $("m-theme").onclick = () => { closeMenu(true); setTheme(app.dataset.theme === "dark" ? "light" : "dark"); retenirTheme(); store.set(PREFS_KEY, prefs); };
  $("credits-open").onclick = () => openSettings("usage");
  let setTab = "general";
  function openSettings(t) {
    $("set-theme").value = app.dataset.theme; $("set-custom").value = prefs.custom; $("set-web").checked = prefs.web; $("set-style").value = prefs.style; $("set-model").value = prefs.modele; $("set-effort").value = prefs.effort; $("set-depth").value = prefs.profondeur;
    showTab(t || setTab); if (!$("dlg-settings").open) $("dlg-settings").showModal();
    if (t === "usage") loadUsage();
  }
  function showTab(t) {
    setTab = t; document.querySelectorAll("#set-nav button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
    document.querySelectorAll(".set-body section").forEach(s => s.hidden = s.dataset.p !== t);
    if (t === "usage") loadUsage();
  }
  $("set-nav").addEventListener("click", e => { const b = e.target.closest("button[data-t]"); if (b) showTab(b.dataset.t); });
  $("set-save").onclick = () => {
    prefs.custom = $("set-custom").value.trim().slice(0, 600); prefs.web = $("set-web").checked; prefs.style = $("set-style").value; prefs.modele = $("set-model").value; prefs.effort = $("set-effort").value; prefs.profondeur = $("set-depth").value;
    webOn = prefs.web; setTheme($("set-theme").value); retenirTheme(); store.set(PREFS_KEY, prefs); refreshModelUi(); $("dlg-settings").close(); toast("Paramètres enregistrés.");
  };
  ["set-model", "set-effort", "set-depth", "set-web", "set-style"].forEach(id => $(id).addEventListener("change", () => { const p = { ...prefs, modele: $("set-model").value, effort: $("set-effort").value, profondeur: $("set-depth").value }; $("set-cost").textContent = costText.call(null).replace(/\d+ crédit/, estCredits(p, $("set-web").checked) + " crédit"); }));
  $("set-clear").onclick = async () => { if (confirm("Supprimer toutes vos conversations ChatGDB et leurs pièces jointes sur cet appareil ?")) { convs = []; persist(); await idb.clear(); $("dlg-settings").close(); show(null); } };
  async function loadUsage() {
    Hub.call("credits").then(o => { if (o.credits) credits(o.credits); }).catch(() => {});
  }

  // ---------- menu contextuel d'une conversation ----------
  let ctxEl = null;
  function closeCtx() { if (ctxEl) { ctxEl.remove(); ctxEl = null; document.querySelectorAll(".conv.open").forEach(c => c.classList.remove("open")); } }
  function openCtx(btn, c) {
    closeCtx(); const r = btn.getBoundingClientRect(); ctxEl = el("div", { className: "ctx", role: "menu" });
    const add = (icon, label, fn, cls = "") => { const b = el("button", { type: "button", className: cls, innerHTML: ic(icon, "sm") + esc(label) }); b.onclick = ev => { ev.stopPropagation(); closeCtx(); fn(); }; ctxEl.append(b); };
    if (!c.example) { add("pin", c.pinned ? "Désépingler" : "Épingler", () => { c.pinned = !c.pinned; persist(); drawList(); drawChats(); if (current === c) $("pin").classList.toggle("on", !!c.pinned); });
      add("pencil", "Renommer", () => rename(c)); add("trash", "Supprimer", () => removeConv(c), "danger"); }
    add("share", "Exporter", () => exportConv(c));
    app.append(ctxEl); ctxEl.style.left = Math.min(innerWidth - 190, r.left) + "px"; ctxEl.style.top = Math.min(innerHeight - ctxEl.offsetHeight - 8, r.bottom + 4) + "px";
  }
  function rename(c) { const t = (prompt("Nom de la conversation :", c.title) || "").trim(); if (t) { c.title = t.slice(0, 80); persist(); if (current === c) $("title").textContent = c.title; drawList(); drawChats(); } }
  function removeConv(c) { if (!confirm("Supprimer cette conversation ?")) return; convs = convs.filter(k => k !== c); persist(); idb.delConv(c.id); if (current === c) show(null); else { drawList(); drawChats(); } }
  function exportConv(c) {
    const txt = "# " + c.title + "\n\n" + c.messages.map(m => (m.role === "user" ? "**Vous**\n\n" : "**ChatGDB**\n\n") + m.text.replace(/<artifact[^>]*title="([^"]*)"[^>]*>([\s\S]*?)<\/artifact>/g, (_, t, x) => `\n\n### ${t}\n\n${x}\n`) + (m.sources && m.sources.length ? "\n\nSources :\n" + m.sources.map((s, i) => `${i + 1}. ${s.title} — ${s.url}`).join("\n") : "")).join("\n\n---\n\n");
    download(safeName(c.title) + ".md", txt, "text/markdown");
  }

  // ---------- listes : récentes, toutes les conversations, artefacts, recherche ----------
  const when = ts => { const now = new Date(), day = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(); return ts >= day ? "Aujourd’hui" : ts >= day - 864e5 ? "Hier" : ts >= day - 6 * 864e5 ? "7 derniers jours" : "Plus ancien"; };
  const sorted = () => convs.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updated - a.updated);
  function convRow(c, onOpen) {
    const row = el("div", { className: "conv" + (current && current.id === c.id && view === "chat" ? " on" : ""), role: "button", tabIndex: 0 });
    if (c.pinned) row.append(el("span", { className: "pinned-ic", innerHTML: ic("pin") }));
    row.append(el("span", { textContent: c.title, title: c.title }));
    const mb = el("button", { className: "menu-btn", type: "button", ariaLabel: "Options de la conversation", title: "Options", innerHTML: "⋯" }); mb.onclick = ev => { ev.stopPropagation(); row.classList.add("open"); openCtx(mb, c); }; row.append(mb);
    row.onclick = onOpen; row.onkeydown = e => { if (e.key === "Enter") onOpen(); }; return row;
  }
  function drawList() {
    const box = $("convs"); box.textContent = ""; const l = sorted().slice(0, 14);
    l.forEach(c => box.append(convRow(c, () => { show(c); })));
    box.append(convRow(EXAMPLE, () => show(EXAMPLE)));
    if (!convs.length) box.prepend(el("p", { className: "empty", textContent: "Vos conversations apparaîtront ici." }));
  }
  function drawChats() {
    const q = $("q").value.trim().toLowerCase(), box = $("chat-list"); box.textContent = "";
    const list = sorted().filter(c => !q || (c.title + " " + c.messages.map(m => m.text).join(" ")).toLowerCase().includes(q));
    $("chats-count").textContent = convs.length ? list.length + " conversation" + (list.length > 1 ? "s" : "") + (q ? " trouvée" + (list.length > 1 ? "s" : "") : "") : "";
    if (!list.length) { box.append(el("div", { className: "empty-page", textContent: convs.length ? "Aucune conversation ne correspond." : "Aucune conversation pour l’instant. Posez votre première question !" })); return; }
    const groups = [["Épinglées", c => c.pinned], ...["Aujourd’hui", "Hier", "7 derniers jours", "Plus ancien"].map(g => [g, c => !c.pinned && when(c.updated) === g])];
    groups.forEach(([label, f]) => { const items = list.filter(f); if (!items.length) return; box.append(el("div", { className: "group" }, el("h2", { textContent: label })));
      const rows = el("div", { className: "rows" }); items.forEach(c => { const r = el("button", { className: "rowitem", type: "button" }, el("b", { textContent: c.title }), el("small", { textContent: new Date(c.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + " · " + c.messages.length + " messages" }));
        const mb = el("span", { className: "icon-btn", role: "button", tabIndex: 0, ariaLabel: "Options", innerHTML: "⋯" }); mb.onclick = ev => { ev.stopPropagation(); openCtx(mb, c); }; r.append(mb); r.onclick = () => show(c); rows.append(r); }); box.append(rows); });
  }
  $("q").addEventListener("input", drawChats);
  function artifactsOf(c) {
    const ids = [], seen = new Set(); c.messages.forEach(m => { if (m.role !== "user") parse(m.text).forEach(s => { if (s.t === "art" && !seen.has(s.id)) { seen.add(s.id); ids.push(s.id); } }); });
    return ids.map(id => { const v = versionsOf(c, id); return { id, conv: c, last: v[v.length - 1], n: v.length }; }).filter(x => x.last);
  }
  function drawArtifacts() {
    const q = $("art-q").value.trim().toLowerCase(), box = $("art-list"); box.textContent = ""; let total = 0;
    [...sorted(), EXAMPLE].forEach(c => {
      const items = artifactsOf(c).filter(a => !q || a.last.title.toLowerCase().includes(q)); if (!items.length) return; total += items.length;
      const h = el("h2", { innerHTML: esc(c.title) + " <small>· " + items.length + " artefact" + (items.length > 1 ? "s" : "") + "</small>" }); h.onclick = () => show(c);
      const tiles = el("div", { className: "tiles" });
      items.forEach(a => { const k = KINDS[a.last.type]; const t = el("button", { className: "tile", type: "button" }, el("span", { className: "ico", innerHTML: ic(k.ico) }), el("span", {}, el("b", { textContent: a.last.title }), el("small", { textContent: k.label + (a.n > 1 ? " · " + a.n + " versions" : "") }))); t.onclick = () => { show(c); openArt(c, a.id, a.n - 1); }; tiles.append(t); });
      box.append(el("div", { className: "group" }, h, tiles));
    });
    if (!total) box.append(el("div", { className: "empty-page", textContent: q ? "Aucun artefact ne correspond." : "Aucun artefact pour l’instant : demandez à ChatGDB de rédiger un document, un tableau ou une page." }));
  }
  $("art-q").addEventListener("input", drawArtifacts);
  $("nav-artifacts").onclick = () => setView("artifacts"); $("nav-chats").onclick = () => setView("chats");
  const dsearch = $("dlg-search");
  function openSearch() { $("sq").value = ""; drawSearch(); if (!dsearch.open) dsearch.showModal(); setTimeout(() => $("sq").focus(), 0); }
  function drawSearch() {
    const q = $("sq").value.trim().toLowerCase(), box = $("sres"); box.textContent = "";
    const hit = (t, q) => t.toLowerCase().includes(q), snip = (t, q) => { const i = t.toLowerCase().indexOf(q); return (i > 30 ? "…" : "") + t.slice(Math.max(0, i - 30), i + 80).replace(/\s+/g, " "); };
    const cs = [...sorted(), EXAMPLE], res = [], arts = [];
    cs.forEach(c => { if (!q) { if (res.length < 8) res.push([c, ""]); return; } const m = c.messages.find(m => hit(m.text.replace(/<[^>]+>/g, " "), q)); if (hit(c.title, q) || m) res.push([c, m && !hit(c.title, q) ? snip(m.text.replace(/<[^>]+>/g, " "), q) : ""]); artifactsOf(c).forEach(a => { if (q && hit(a.last.title, q)) arts.push(a); }); });
    if (res.length) { box.append(el("div", { className: "sh", textContent: q ? "Conversations" : "Récentes" })); res.slice(0, 12).forEach(([c, s]) => { const b = el("button", { type: "button" }, el("span", { className: "t" }, el("b", { textContent: c.title }), el("small", { textContent: s || new Date(c.updated === Infinity ? Date.now() : c.updated).toLocaleDateString("fr-FR") }))); b.onclick = () => { dsearch.close(); show(c); }; box.append(b); }); }
    if (arts.length) { box.append(el("div", { className: "sh", textContent: "Artefacts" })); arts.slice(0, 8).forEach(a => { const b = el("button", { type: "button" }, el("span", { className: "ico", innerHTML: ic(KINDS[a.last.type].ico) }), el("span", { className: "t" }, el("b", { textContent: a.last.title }), el("small", { textContent: a.conv.title }))); b.onclick = () => { dsearch.close(); show(a.conv); openArt(a.conv, a.id, a.n - 1); }; box.append(b); }); }
    if (!res.length && !arts.length) box.append(el("p", { className: "muted", style: "padding:14px", textContent: "Aucun résultat." }));
  }
  $("sq").addEventListener("input", drawSearch); $("nav-search").onclick = openSearch;
  dsearch.addEventListener("click", e => { if (e.target === dsearch) dsearch.close(); });

  // ---------- fil de discussion ----------
  // Trois suggestions seulement, tirées au sort à chaque nouvelle conversation (jamais de rédaction à la place du chef : voir la charte).
  const SUGG_TOUTES = [
    ["compass", "Orientation", "Prépare un itinéraire de raid et ouvre-le dans Cartes IGN."],
    ["tree", "Froissartage", "Comment concevoir un banc dans CathIA et sortir le plan coté ?"],
    ["book", "La fédération", "Présente-moi les trois branches de la fédération."],
    ["help", "Besoin d’aide", "Je n’arrive pas à utiliser une application : aide-moi à écrire au service informatique."],
    ["book", "Documentation", "Où trouver dans l'intranet les documents administratifs d'un chef d'unité ?"],
    ["compass", "Grand jeu", "J'ai une idée de grand jeu : aide-moi à vérifier qu'il est réalisable et sûr."]
  ];
  const piocher = () => SUGG_TOUTES.slice().sort(() => Math.random() - .5).slice(0, 3);
  function welcome() {
    const box = el("div", { className: "welcome" });
    box.append(el("img", { className: "logo", src: LOGO.uri, alt: "" }), el("h2", { textContent: "Bonjour " + first + ", comment puis-je vous aider ?" }), el("p", { textContent: "L’assistant de la Fédération des Scouts et Guides Godefroy de Bouillon." }));
    if (window.GDBCharte && !GDBCharte.accepte()) { box.append(GDBCharte.carte(() => { const nouv = welcome(); box.replaceWith(nouv); try { input.focus(); } catch (e) { /* ignoré */ } })); GDBCharte.synchro(() => { if (box.isConnected) box.replaceWith(welcome()); }); return box; }
    const cards = el("div", { className: "cards" });
    piocher().forEach(([i, h, t]) => { const c = el("button", { className: "card", type: "button" }, el("span", { className: "ci", innerHTML: ic(i) }), el("b", { textContent: h }), el("small", { textContent: t })); c.onclick = () => { $("input").value = t; autosize(); $("input").focus(); }; cards.append(c); });
    const caps = el("div", { className: "caps" });
    [["globe", "Recherche sur fsggb.fr et le web"], ["image", "Voit vos images"], ["file", "Lit vos PDF"], ["code", "Crée documents, pages et tableaux"], ["library", "Connaît la bibliothèque"]].forEach(([i, t]) => caps.append(el("span", { className: "cap", innerHTML: ic(i) + esc(t) })));
    box.append(cards, caps); return box;
  }
  function attsOf(m) {
    if (!m.atts || !m.atts.length) return null;
    const box = el("div", { className: "thumbs" });
    m.atts.forEach(a => box.append(a.t ? el("img", { className: "thumb", src: a.t, alt: a.n }) : el("span", { className: "filechip", innerHTML: ic("file") + esc(a.n) })));
    return box;
  }
  function botBody(m, conv) {
    const body = el("div", { className: "body" });
    if (m.degrade) body.append(el("div", { className: "degrade", textContent: m.degrade }));
    curSources = m.sources || [];
    const morceaux = E.fil(m.text, m.steps); let sansId = 0, wrap;
    // texte, phrases d'annonce et étapes dans l'ordre où ils sont arrivés (etapes.js)
    morceaux.forEach((q, rang) => {
    if (q.groupe) { body.append(E.groupe(q.groupe, { el, ic, cle: m.id + ":" + q.i, courant: !!m.vif && rang === morceaux.length - 1 && !!q.groupe[q.groupe.length - 1].t0, lire: k => idb.get(k) })); return; }
    wrap = el("div", { className: "md" }); body.append(wrap);
    if (q.dit) { wrap.classList.add("dit"); wrap.innerHTML = md(q.dit); return; }
    parse(q.texte, sansId).forEach(s => {
      if (s.t === "art" && /^a\d+$/.test(s.id)) sansId++;
      if (s.t === "text") { if (s.v.trim()) wrap.insertAdjacentHTML("beforeend", md(s.v)); return; }
      const k = KINDS[s.type], vers = versionsOf(conv, s.id), idx = Math.max(0, vers.findIndex(x => x.msg === m));
      const card = el("button", { className: "afc" + (openArtId === s.id ? " on" : ""), type: "button" },
        el("span", { className: "ico", innerHTML: ic(k.ico) }), el("span", {}, el("b", { textContent: s.title }), el("small", { textContent: k.label + (vers.length > 1 ? " · version " + (idx + 1) + " sur " + vers.length : "") })), el("span", { className: "go", innerHTML: "Ouvrir" + ic("chev") }));
      card.onclick = () => openArt(conv, s.id, idx); wrap.append(card);
      // Une carte (Cartes IGN) s'affiche aussi directement dans la réponse, en lecture seule, dès qu'elle devient visible
      if (s.type === "app" && window.GDBApps && GDBApps.urlOf) {
        const sp = GDBApps.parseSpec(s.content), u = sp && GDBApps.urlOf(sp);
        if (u && /\/ScoutMap\//.test(u.pathname)) {
          const box = el("div", { className: "inline-map" }, el("button", { className: "btn", type: "button", textContent: "Afficher la carte ici" }));
          const montrer = () => { if (box.dataset.ok) return; box.dataset.ok = "1"; box.textContent = ""; box.append(GDBApps.makeFrame(u.href, s.title, sp.commandes)); };
          box.firstChild.onclick = montrer;
          if (window.IntersectionObserver) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); montrer(); } }, { rootMargin: "100px" }); io.observe(box); }
          wrap.append(box);
        }
      }
    });
    });
    if (m.sources && m.sources.length) { const src = el("div", { className: "sources" }); m.sources.forEach((s, i) => src.append(el("a", { className: "src", id: "src-" + i, href: s.url, target: "_blank", rel: "noopener noreferrer", innerHTML: `<i>${i + 1}</i><span><b>${esc(s.title)}</b><small>${esc(host(s.url))}</small></span>` }))); body.append(src); }
    curSources = [];
    (m.fichiers || []).forEach(f => body.append(fichierCard(f, conv)));
    return body;
  }
  // Fichiers à joindre sous la réponse : TOUJOURS une carte « Ouvrir / Télécharger » quand un document a été créé ou modifié. 1) enregistrement direct (jusqu'à 12 s, deux essais) ;
  // 2) à défaut, le dernier enregistrement de la conversation (le volet a pu être fermé entre-temps).
  async function fichiersDuMessage(idMsg) {
    const extras0 = GA.extras ? GA.extras() : [];
    if (!(GA.aTouche && GA.aTouche()) && !(GA.sale && GA.sale())) return extras0;
    let f = null;
    for (let essai = 0; essai < 2 && !f; essai++) { try { if (GA.pret && GA.pret()) f = await avecDelai(GA.sauverDoc(idMsg).catch(() => null), 12000); } catch { /* ignoré */ } }
    if (!f && GA.fichierRecent) { try { f = await GA.fichierRecent(idMsg); } catch { /* ignoré */ } }
    return (f ? [f] : []).concat(extras0, GA.extras ? GA.extras() : []);
  }
  // Les fichiers créés vont dans « Mes fichiers » de la personne, sur le serveur (fichiers.js de l'intranet). conv.mes retient lequel est lequel : la suite
  // de la conversation met à jour le même fichier. Si la personne l'a modifié entre-temps, le serveur garde les deux.
  const cleMes = f => window.Fichiers ? Fichiers.dossier(f.appli) + "|" + f.name : "";
  async function garderMien(conv, f, octets, ia) {
    const cle = cleMes(f), deja = (conv.mes = conv.mes || {})[cle];
    const o = await Fichiers.ecrire({ octets, nom: f.name, appli: Fichiers.pour(f.appli, f.name), id: deja && deja.id, base: deja && deja.maj, cle: deja ? "" : conv.id + "|" + cle, ia });
    conv.mes[cle] = { id: o.fichier.id, maj: o.fichier.maj }; return o;
  }
  async function rangerFichiers(conv, liste) {
    if (!window.Fichiers || !Hub.token) return;
    let refus = "";
    for (const f of liste) {
      if (!Fichiers.dossier(f.appli)) continue;
      try { const rec = await stockDocs.lire(f.cle); if (!rec || !rec.bytes) continue; const o = await garderMien(conv, f, rec.bytes, true); f.mes = o.fichier.id; f.mesApp = o.fichier.appli; }
      catch (e) { refus = e.message; }
    }
    persist(); if (conv === current && !busy) drawThread(false);
    if (refus) notice("Le document est gardé dans la conversation, mais pas dans « Mes fichiers » : " + refus);
  }
  if (GA.setAuteur) GA.setAuteur(user.name || "");
  if (GA.crochets) {
    GA.crochets.ouvert = (app, x) => { if (current) (current.mes = current.mes || {})[app + "|" + x.nom] = { id: x.id, maj: x.maj }; };
    // Ctrl+S fait par la personne dans le volet : même fichier mis à jour
    GA.crochets.parLaPersonne = f => {
      if (busy || !current || !window.Fichiers || !Hub.token || !Fichiers.deTravail(Fichiers.dossier(f.appli), f.name)) return false;
      garderMien(current, f, f.bytes, false).then(() => { persist(); toast("Enregistré dans Mes fichiers"); }).catch(e => { Fichiers.telecharger(f.name, f.bytes); toast(e.message + " Le fichier a été téléchargé."); });
      return true;
    };
  }
  // Version la plus récente (la personne a pu la modifier dans l'application) remise dans la conversation avant d'ouvrir ou de télécharger
  async function relireMien(f, conv) {
    if (!f.mes || !window.Fichiers) return;
    try { const x = await Fichiers.lire(f.mes), rec = await stockDocs.lire(f.cle) || {}; await stockDocs.ecrire({ ...rec, k: f.cle, appli: f.appli, app: f.app, name: x.nom, taille: x.taille, bytes: x.octets }); GA.crochets.ouvert(Fichiers.dossier(f.appli), x); } catch { /* hors ligne ou supprimé : copie de la conversation */ }
  }
  // Document de travail d'une application, gardé dans la conversation : rouvrable et téléchargeable à tout moment
  function fichierCard(f, conv) {
    const card = el("div", { className: "afc fich" }, el("span", { className: "ico", innerHTML: ic(f.appli === "gridcraft" ? "table" : "file") }),
      el("span", {}, el("b", { textContent: f.name }), el("small", { textContent: f.app + (f.mes ? " · dans Mes fichiers" : f.extra ? " · fichier exporté" : " · enregistré dans la conversation") + (f.taille ? " · " + Math.max(1, Math.round(f.taille / 1024)) + " Ko" : "") })));
    const b1 = el("button", { className: "btn", type: "button", textContent: "Ouvrir" }), b2 = el("button", { className: "btn", type: "button", textContent: "Télécharger" });
    if (f.extra && !f.mes) b1.hidden = true;
    b1.onclick = async () => { GA.setConv(conv.id, stockDocs); b1.disabled = true; b1.textContent = "Ouverture…"; await relireMien(f, conv); const ok = await GA.rouvrir(f, { mount: mountLive, unmount: closeArt }).catch(() => false); b1.disabled = false; b1.textContent = "Ouvrir"; if (!ok) toast("Impossible de rouvrir ce fichier : essayez « Télécharger »."); };
    b2.onclick = async () => { GA.setConv(conv.id, stockDocs); await relireMien(f, conv); if (!(await GA.telecharger(f).catch(() => false))) toast("Fichier introuvable sur cet appareil."); };
    // Fichier sans pont (Photoshop, PDF exporté…) : ouvert dans sa vraie application, avec « Mes fichiers »
    const ouvrir = f.mes && f.extra ? el("a", { className: "btn", href: Fichiers.adresse(f.mesApp, f.mes), target: "_blank", rel: "noopener", textContent: "Ouvrir" }) : b1;
    card.append(el("span", { className: "fich-actions" }, ouvrir, b2)); return card;
  }
  function drawThread(scroll = true) {
    const th = $("thread"); th.textContent = "";
    if (!current || !current.messages.length) { th.append(welcome()); return; }
    if (current.example) th.append(el("div", { className: "example-note", textContent: "Exemple de conversation : elle montre ce que ChatGDB saura produire (documents, pages interactives, tableaux, images). Les réponses de cet exemple ne viennent pas de l’IA." }));
    current.messages.forEach((m, i) => {
      const msg = el("div", { className: "msg " + (m.role === "user" ? "user" : "bot") });
      msg.append(m.role === "user" ? el("span", { className: "who", textContent: first.charAt(0).toUpperCase() }) : el("span", { className: "who" }, el("img", { src: LOGO.petit, alt: "" })));
      const last = i === current.messages.length - 1, acts = el("div", { className: "actions" });
      const btn = (i2, label, title, fn) => { const b = el("button", { type: "button", title, ariaLabel: title, innerHTML: ic(i2) + (label ? esc(label) : "") }); b.onclick = fn; acts.append(b); return b; };
      if (m.role === "user") {
        const body = el("div", { className: "body" }), a = attsOf(m); if (a) body.append(a);
        body.append(el("div", { className: "bubble", textContent: m.text }, metaMsg(m)));
        btn("copy", "", "Copier", () => copy(m.text));
        if (!current.example && live && !busy) btn("pencil", "", "Modifier le message", () => editMsg(i, body));
        body.append(acts); msg.append(body);
      } else {
        const body = botBody(m, current); body.append(metaMsg(m));
        btn("copy", "Copier", "Copier la réponse", () => copy(m.text.replace(/<\/?artifact[^>]*>/g, "")));
        const up = btn("up", "", "Bonne réponse", () => { m.fb = m.fb === "up" ? "" : "up"; persist(); up.classList.toggle("on", m.fb === "up"); dn.classList.remove("on"); toast("Merci pour votre retour."); });
        const dn = btn("down", "", "Réponse insuffisante", () => { m.fb = m.fb === "down" ? "" : "down"; persist(); dn.classList.toggle("on", m.fb === "down"); up.classList.remove("on"); toast("Merci, nous en tenons compte."); });
        up.classList.toggle("on", m.fb === "up"); dn.classList.toggle("on", m.fb === "down");
        if (!current.example && last && live && !busy) btn("refresh", "Réessayer", "Régénérer la réponse", () => regenerate());
        body.append(acts); msg.append(body);
      }
      th.append(msg);
    });
    if (busy) th.append(liveNode());
    if (scroll) th.scrollTop = th.scrollHeight;
  }
  // Heure du message et, pour ChatGDB, le temps mis à répondre (en secondes)
  const hhmm = t => { const d = new Date(t); return d.getHours().toString().padStart(2, "0") + ":" + d.getMinutes().toString().padStart(2, "0"); };
  const duree = s => s < 60 ? s.toFixed(s < 10 ? 1 : 0).replace(".", ",") + " s" : Math.floor(s / 60) + " min " + Math.round(s % 60) + " s";
  function metaMsg(m) {
    const t = m.time ? hhmm(m.time) : "";
    return el("span", { className: "meta", textContent: m.role === "user" ? t : (m.duree ? "Réponse en " + duree(m.duree) + (t ? " · " + t : "") : t) });
  }
  let debutReponse = 0, chrono = 0;
  function liveNode() {
    const n = el("div", { className: "msg bot", id: "live-msg" }, attente(), el("span", { className: "who" }, el("img", { src: LOGO.petit, alt: "" }))); ecrit(n);
    const m = { id: liveId, text: liveText, sources: [], steps: liveSteps, vif: true }, body = botBody(m, current);
    body.append(E.ligne(el, activite, tempsPasse(), liveId)); n.append(body); return n;
  }
  const tempsPasse = () => debutReponse ? E.temps(Date.now() - debutReponse) : "";
  // L'attente de ChatGDB, la même partout (attente.js). Dès la première étape ou les premières lignes, elle laisse la place au petit logo et au fil des étapes (etapes.js).
  const attente = () => el("gdb-attente");
  const ecrit = n => { n.classList.toggle("ecrit", liveText.length > 120 || liveSteps.length > 0); return n; };
  function updateLive() { const old = $("live-msg"); if (old) { const th = $("thread"), enBas = th.scrollHeight - th.scrollTop - th.clientHeight < 120; ecrit(old); E.fusionner(old.querySelector(".body"), liveNode().querySelector(".body")); if (enBas) th.scrollTop = th.scrollHeight; } }
  // clics dans le fil : copie de code, citations, images
  $("thread").addEventListener("click", e => {
    const t = e.target;
    const cp = t.closest("[data-copy]"); if (cp) { copy(cp.closest(".pre").querySelector("code").textContent); return; }
    const ci = t.closest(".cite"); if (ci) { e.preventDefault(); const s = ci.closest(".body").querySelector("#src-" + (+ci.dataset.n - 1)); if (s) { s.scrollIntoView({ block: "center", behavior: "smooth" }); s.classList.add("flash"); setTimeout(() => s.classList.remove("flash"), 1400); } return; }
    if (t.matches("img.mdimg, img.thumb, .pshot img, img.vig")) { $("lb-img").src = t.src; $("dlg-image").showModal(); }
  });
  $("thread").addEventListener("error", e => { if (e.target.matches && e.target.matches("img.mdimg")) e.target.remove(); }, true);
  $("dlg-image").addEventListener("click", e => { if (e.target.id === "dlg-image") e.target.close(); });

  function show(c) {
    setView("chat"); current = c; $("title").textContent = c ? c.title : "Nouvelle conversation"; $("badge").hidden = !(c && c.example);
    $("pin").hidden = !c || c.example; $("pin").classList.toggle("on", !!(c && c.pinned)); $("export").hidden = !c;
    closeArt(); drawList(); drawThread(false); $("thread").scrollTop = 0; notice(closedMsg && !live ? closedMsg : ""); updateSend();
  }
  $("new").onclick = () => { show(null); $("input").focus(); };
  $("title").onclick = () => { if (view === "chat" && current && !current.example) rename(current); };
  $("pin").onclick = () => { if (!current) return; current.pinned = !current.pinned; persist(); $("pin").classList.toggle("on", current.pinned); drawList(); };
  $("export").onclick = () => { if (current) exportConv(current); };

  // ---------- volet des artefacts ----------
  function openArt(conv, id, ver) {
    const vers = versionsOf(conv, id); if (!vers.length) return;
    openArtId = id; openArtVer = Math.max(0, Math.min(ver, vers.length - 1)); tab = "prev";
    app.dataset.art = "open"; $("art").hidden = false; if (innerWidth < 1250 && !mobile() && app.dataset.side === "open") setSide(false); renderArt(conv); drawThread(false);
  }
  // application ouverte par l'IA pendant son travail (hors conversation) : cadre visible, que la personne peut aussi utiliser
  function mountLive(url, title) {
    openArtId = null; app.dataset.art = "open"; $("art").hidden = false;
    $("art-ico").innerHTML = '<use href="#i-layers"/>'; $("art-name").textContent = title || "Application"; $("art-kind").textContent = "pilotée par ChatGDB";
    ["art-ver", "art-reprendre", "art-edit", "art-dl", "art-copy", "art-print", "art-run"].forEach(id => { $(id).hidden = true; }); $("tab-prev").parentElement.hidden = true; $("art-ext").hidden = false; $("art-ext").href = url;
    $("art").classList.add("full");   // une application s'ouvre en pleine page (le bouton plein écran du volet la remet à côté de la conversation)
    const body = $("art-body"); body.textContent = ""; const f = GA.makeFrame(url, title);
    body.append(f); GA.setFrame(f); return f;
  }
  function closeArt() { openArtId = null; app.dataset.art = "closed"; $("art").hidden = true; $("art").classList.remove("full"); }
  function renderArt(conv = current) {
    const vers = versionsOf(conv, openArtId), a = vers[openArtVer]; if (!a) return closeArt();
    const k = KINDS[a.type];
    $("art-ico").innerHTML = `<use href="#i-${k.ico}"/>`; $("art-name").textContent = a.title; $("art-kind").textContent = k.label;
    const sel = $("art-ver"); sel.hidden = vers.length < 2; sel.textContent = "";
    vers.forEach((v, i) => sel.append(el("option", { value: i, textContent: "V" + (i + 1) + " sur " + vers.length + (v.edited ? " (modifiée)" : ""), selected: i === openArtVer })));
    $("art-dl").hidden = $("art-copy").hidden = false; $("art-ext").hidden = true;
    $("tab-prev").setAttribute("aria-selected", String(tab === "prev")); $("tab-code").setAttribute("aria-selected", String(tab === "code")); $("art-edit").setAttribute("aria-pressed", String(tab === "edit"));
    $("art-edit").hidden = a.type === "app" || !!conv.example; $("art-print").hidden = !["html", "markdown", "svg"].includes(a.type);
    $("art-run").hidden = !(isAdmin && a.type === "code" && GA.hasFrame && GA.hasFrame());
    $("tab-prev").parentElement.hidden = false;
    const body = $("art-body"); body.textContent = "";
    $("art-reprendre").hidden = !(openArtVer < vers.length - 1 && !conv.example && tab !== "edit");   // ancienne version : on peut en repartir, sans rien effacer
    if (!$("art-reprendre").hidden) {
      const n = openArtVer + 1, b = $("art-reprendre");
      b.onclick = () => busy ? toast("ChatGDB travaille : attendez la fin de sa réponse.") : ajouterVersion(conv, a, a.content, "La version " + n + " redevient la version de travail : ChatGDB repartira d'elle.");
    }
    if (tab === "code") { const pre = el("pre", { className: "raw" }); if (window.GDBColor) pre.innerHTML = window.GDBColor.coloriser(a.content, a.type, a.lang); else pre.textContent = a.content; body.append(pre); return; }
    if (tab === "edit" && a.type !== "app" && !conv.example) { body.append(editeurArt(conv, a)); return; }
    if (a.type === "markdown") { curSources = []; body.append(el("div", { className: "md", innerHTML: md(a.content) })); }
    else if (a.type === "app") {
      const u = GA.urlOf && GA.urlOf(GA.parseSpec(a.content));
      if (!u) body.append(el("p", { className: "muted", style: "padding:18px", textContent: "Application inconnue ou non autorisée." }));
      else { const sp = GA.parseSpec(a.content), f = GA.makeFrame(u.href, a.title, sp && sp.commandes); $("art-ext").hidden = false; $("art-ext").href = u.href; body.append(f); GA.setFrame(f); }
    }
    else if (a.type === "html") {
      const csp = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: blob: https://scouthub.fsggb.workers.dev/scan25/; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; font-src data:; form-action \'none\'; base-uri \'none\'; frame-src \'none\'; connect-src \'none\'">';
      const f = el("iframe", { title: a.title, sandbox: "allow-scripts", referrerPolicy: "no-referrer" }); body.append(f);
      if (IW) IW.suivre(f, c => IW.barre(c, () => renderArt(conv)));   // photos d'internet : téléchargées par ChatGDB, jamais par la page (images-web.js)
      vraiesImages(conv, a.content).then(t => { f.srcdoc = csp + (IW ? IW.preparer(t) : t); });
    } else if (a.type === "svg") { const i = el("img", { alt: a.title }); body.append(el("div", { className: "svgwrap" }, i)); vraiesImages(conv, a.content).then(t => IW ? IW.integrer(t) : t).then(t => { i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(t); }); }
    else if (a.type === "csv") {
      const rows = a.content.split(/\r?\n/).filter(Boolean).map(line => { const out = []; let cur = "", q = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === "," || ch === ";") { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out; });
      body.append(el("div", { className: "md", innerHTML: "<table><thead><tr>" + (rows[0] || []).map(c => `<th>${esc(c)}</th>`).join("") + "</tr></thead><tbody>" + rows.slice(1).map(r => "<tr>" + r.map(c => `<td>${esc(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table>" }));
    } else { const pre = el("pre", { className: "raw" }); if (window.GDBColor) pre.innerHTML = window.GDBColor.coloriser(a.content, a.type, a.lang); else pre.textContent = a.content; body.append(pre); }
  }
  // ---------- édition d'un artefact : source à gauche (ou en haut), aperçu mis à jour en direct ----------
  const CSP_ART = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: blob: https:; style-src \'unsafe-inline\'; font-src data:; form-action \'none\'; base-uri \'none\'">';
  function apercuArt(type, content) {
    if (type === "markdown") { curSources = []; return el("div", { className: "md", innerHTML: md(content) }); }
    if (type === "html") { const f = el("iframe", { title: "Aperçu", sandbox: "allow-scripts", referrerPolicy: "no-referrer" }); if (IW) IW.suivre(f, c => IW.barre(c, () => f.replaceWith(apercuArt(type, content)))); vraiesImages(current, content).then(t => { f.srcdoc = CSP_ART.replace("default-src 'none';", "default-src 'none'; script-src 'unsafe-inline';").replace(" https:", "") + (IW ? IW.preparer(t) : t); }); return f; }
    if (type === "svg") { const i = el("img", { alt: "" }); vraiesImages(current, content).then(t => IW ? IW.integrer(t) : t).then(t => { i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(t); }); return el("div", { className: "svgwrap" }, i); }
    if (type === "csv") { const rows = content.split(/\r?\n/).filter(Boolean).map(l => l.split(/[,;](?=(?:[^"]*"[^"]*")*[^"]*$)/).map(c => c.replace(/^"|"$/g, "").replace(/""/g, '"'))); return el("div", { className: "md", innerHTML: "<table><thead><tr>" + (rows[0] || []).map(c => `<th>${esc(c)}</th>`).join("") + "</tr></thead><tbody>" + rows.slice(1).map(r => "<tr>" + r.map(c => `<td>${esc(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table>" }); }
    return null;   // code : pas d'aperçu
  }
  // Une version choisie par la personne (modifiée, ou ancienne reprise) est rangée dans la dernière réponse de ChatGDB : il la verra à la prochaine question et repartira d'elle
  function ajouterVersion(conv, a, texte, dire) {
    const m = [...conv.messages].reverse().find(x => x.role !== "user"); if (!m) return;
    (m.edits ||= []).push({ id: a.id, type: a.type, title: a.title, lang: a.lang || "", content: texte, time: Date.now() });
    conv.updated = Date.now(); persist(); openArtVer = versionsOf(conv, a.id).length - 1; tab = "prev"; renderArt(conv); toast(dire);
  }
  function editeurArt(conv, a) {
    const box = el("div", { className: "art-edit" + (a.type === "code" ? " seul" : "") });
    const ta = el("textarea", { className: "art-src", value: a.content, spellcheck: a.type === "markdown", ariaLabel: "Contenu de l’artefact" });
    const prev = el("div", { className: "art-prev" }), etat = el("span", { className: "muted", textContent: "" });
    let visuel = false, timer = 0;
    const majApercu = () => { if (visuel) return; prev.textContent = ""; const n = apercuArt(a.type, ta.value); if (n) prev.append(n); };
    ta.addEventListener("input", () => { etat.textContent = "Modifications non enregistrées"; clearTimeout(timer); timer = setTimeout(majApercu, a.type === "html" ? 500 : 150); });
    ta.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); enregistrer(); }
      else if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); const p = ta.selectionStart; ta.setRangeText("  ", p, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
    });
    // Pages HTML : modification directe du texte dans l'aperçu (sans exécuter les scripts de la page)
    const bVisuel = el("button", { className: "btn", type: "button", textContent: "Modifier dans l’aperçu", hidden: a.type !== "html", title: "Cliquez dans la page pour changer ses textes ; le code se met à jour" });
    bVisuel.onclick = () => {
      if (!visuel) {
        visuel = true; bVisuel.textContent = "Revenir au code"; prev.textContent = "";
        const f = el("iframe", { title: "Page modifiable", sandbox: "allow-same-origin", srcdoc: CSP_ART + ta.value, referrerPolicy: "no-referrer" });
        const montrerImages = d => d.querySelectorAll('img[src^="doc:"]').forEach(async i => { const r = i.getAttribute("src"), u = X && await X.image(r, garde(conv)); if (u) { i.dataset.repere = r; i.src = u; } });   // le code garde le repère, l'aperçu montre l'image
        f.onload = () => { try { const d = f.contentDocument; d.designMode = "on"; montrerImages(d); d.addEventListener("input", () => { const clone = d.documentElement.cloneNode(true); clone.querySelectorAll('meta[http-equiv="Content-Security-Policy"]').forEach(x => x.remove()); clone.querySelectorAll("img[data-repere]").forEach(i => { i.setAttribute("src", i.dataset.repere); i.removeAttribute("data-repere"); }); ta.value = "<!doctype html>\n" + clone.outerHTML; etat.textContent = "Modifications non enregistrées"; }); } catch { etat.textContent = "Modification directe impossible pour cette page."; } };
        prev.append(f);
      } else { visuel = false; bVisuel.textContent = "Modifier dans l’aperçu"; majApercu(); }
    };
    const annuler = el("button", { className: "btn", type: "button", textContent: "Annuler" });
    annuler.onclick = () => { tab = "prev"; renderArt(conv); };
    const ok = el("button", { className: "btn primary", type: "button", textContent: "Enregistrer" , title: "Enregistrer comme nouvelle version (Ctrl+S)" });
    function enregistrer() {
      const texte = ta.value.replace(/\s+$/, ""); if (texte === a.content) { etat.textContent = "Aucune modification."; return; }
      ajouterVersion(conv, a, texte, "Nouvelle version enregistrée : ChatGDB en tiendra compte.");
    }
    ok.onclick = enregistrer;
    box.append(el("div", { className: "art-edit-bar" }, etat, el("span", { style: "flex:1" }), bVisuel, annuler, ok), el("div", { className: "art-edit-zone" }, ta, prev));
    majApercu(); setTimeout(() => ta.focus(), 0);
    return box;
  }
  // Demande d'autorisation avant d'exécuter du code que l'IA propose elle-même (outil executer_dans_application, admin seulement) :
  // une vraie fenêtre montre le code en entier (coloré) ; rien ne s'exécute sans un clic explicite sur « Autoriser ».
  function demanderSignalement(e) {
    return new Promise(res => {
      const dlg = el("dialog", { className: "dlg-simple" });
      dlg.append(
        el("h2", { textContent: "Prévenir le service informatique ?" }),
        el("p", {}, el("strong", { textContent: String(e.titre || "").slice(0, 120) })),
        el("p", { className: "muted", style: "white-space:pre-wrap;max-height:40vh;overflow:auto", textContent: String(e.description || "").slice(0, 3000) }),
        el("div", { className: "dlg-actions" },
          el("button", { className: "btn", type: "button", textContent: "Ne pas envoyer", onclick: () => dlg.close("non") }),
          el("button", { className: "btn primary", type: "button", textContent: "Envoyer", onclick: () => dlg.close("oui") })));
      document.body.append(dlg); dlg.addEventListener("close", () => { const oui = dlg.returnValue === "oui"; dlg.remove(); res(oui); }); dlg.showModal();
    });
  }
  function demanderExecution(e) {
    return new Promise(res => {
      const code = String(e && e.code || "").slice(0, 20000), raison = String(e && e.raison || "").slice(0, 300);
      if (!code.trim()) return res("Refusé : aucun code reçu.");
      const dlg = el("dialog", { className: "dlg-simple wide" });
      const pre = el("pre", { className: "raw" }); pre.innerHTML = window.GDBColor ? window.GDBColor.coloriser(code, "code", "javascript") : esc(code);
      dlg.append(
        el("h2", { textContent: "ChatGDB veut exécuter du code" }),
        el("p", { className: "muted", textContent: raison || "Aucune raison donnée." }),
        el("div", { style: "max-height:50vh;overflow:auto;border:1px solid var(--line);border-radius:10px;margin:10px 0" }, pre),
        el("div", { className: "dlg-actions" },
          el("button", { className: "btn", type: "button", textContent: "Refuser", onclick: () => { dlg.close("non"); } }),
          el("button", { className: "btn danger", type: "button", textContent: "Autoriser l’exécution", onclick: () => { dlg.close("oui"); } }))
      );
      document.body.append(dlg);
      dlg.addEventListener("close", async () => {
        const autorise = dlg.returnValue === "oui"; dlg.remove();
        if (!autorise) return res("Refusé par l’administrateur : ne propose pas à nouveau le même code sans que l’administrateur le redemande.");
        try {
          const r = await GA.injecter(code);
          res(((r.out ? "Autorisé — sortie :\n" + r.out : "Autorisé — aucune sortie console.") + (r.valeur !== undefined ? "\nValeur renvoyée : " + r.valeur : "")).slice(0, 4000));
        } catch (err) { res("Autorisé, mais erreur à l’exécution : " + (err && err.message || err)); }
      });
      dlg.showModal();
    });
  }
  $("tab-prev").onclick = () => { tab = "prev"; renderArt(); }; $("tab-code").onclick = () => { tab = "code"; renderArt(); }; $("art-edit").onclick = () => { tab = tab === "edit" ? "code" : "edit"; renderArt(); };
  // Exécution dans l'application ouverte : réservé à l'administrateur, toujours sur un clic humain (jamais déclenché seul par l'IA).
  // Aperçu uniquement : le résultat (sortie console, valeur renvoyée, ou erreur) s'affiche ici, rien n'est envoyé automatiquement à ChatGDB.
  $("art-run").onclick = async () => {
    const vers = versionsOf(current, openArtId), a = vers[openArtVer]; if (!a) return;
    if (!confirm("Exécuter ce code dans l’application ouverte, avec accès à sa console ? À n’utiliser que sur du code que vous avez relu.")) return;
    const bt = $("art-run"); bt.disabled = true;
    try {
      const r = await GA.injecter(a.content);
      const t = (r.out ? "Sortie :\n" + r.out : "") + (r.valeur !== undefined ? (r.out ? "\n" : "") + "Valeur renvoyée : " + r.valeur : "") || "(exécuté, aucune sortie console ni valeur renvoyée)";
      alert(t.slice(0, 4000));
    } catch (e) { alert("Erreur : " + (e && e.message || e)); }
    finally { bt.disabled = false; }
  };
  $("art-ver").onchange = e => { openArtVer = +e.target.value; renderArt(); };
  $("art-close").onclick = () => { closeArt(); drawThread(false); };
  const artMenu = v => { $("art-menu").hidden = !v; $("art-plus").setAttribute("aria-expanded", String(v)); };
  $("art-plus").onclick = e => { e.stopPropagation(); artMenu($("art-menu").hidden); };
  document.addEventListener("click", () => artMenu(false)); document.addEventListener("keydown", e => { if (e.key === "Escape") artMenu(false); }); window.addEventListener("blur", () => artMenu(false));   // « blur » : clic dans le cadre de l'application
  $("art-full").onclick = () => $("art").classList.toggle("full");
  $("art-copy").onclick = () => { const a = versionsOf(current, openArtId)[openArtVer]; if (a) copy(a.content); };
  $("art-dl").onclick = async () => { const a = versionsOf(current, openArtId)[openArtVer]; if (!a) return; const k = KINDS[a.type]; download(safeName(a.title) + "." + (a.type === "code" && /^[\w+-]{1,6}$/.test(a.lang) ? a.lang : k.ext), await vraiesImages(current, a.content), k.mime); };
  // Imprimer ou enregistrer en PDF : la page est préparée sans aucun script, avec ses vraies images.
  $("art-print").onclick = async () => {
    const a = versionsOf(current, openArtId)[openArtVer]; if (!a) return; const conv = current;
    const feuille = "<style>@page{margin:16mm}body{font:11pt/1.5 system-ui,sans-serif;color:#111}img{max-width:100%;height:auto}h3,h4,h5{color:#000761;break-after:avoid}figure,img,table{break-inside:avoid}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px 8px}</style>";
    let page = a.type === "markdown" ? feuille + "<h1 style='color:#000761'>" + esc(a.title) + "</h1>" + md(a.content).replace(/data-doc="/g, 'src="') : a.type === "svg" ? feuille + a.content : a.content;
    page = await vraiesImages(conv, page); const f = el("iframe", { title: "Impression", sandbox: "allow-same-origin allow-modals", style: "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0", srcdoc: CSP_ART + "<title>" + esc(a.title) + "</title>" + page });
    f.onload = () => { const w = f.contentWindow; w.addEventListener("afterprint", () => setTimeout(() => f.remove(), 500)); w.focus(); w.print(); }; document.body.append(f);
  };

  // ---------- pièces jointes : images (réduites, conservées), PDF volumineux, fichiers texte ----------
  const MAX_ATT = 8, MAX_PDF = 20 * 1048576, MAX_TXT = 200000;
  const readAs = (f, how) => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ko(r.error); r[how](f); });
  async function shrink(file, max, q) {
    const url = await readAs(file, "readAsDataURL"), img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = url; });
    const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", q);
  }
  async function addFiles(files) {
    for (const f of [...files]) {
      if (pending.length >= MAX_ATT) { toast("Huit pièces jointes au maximum."); break; }
      try {
        if (/^image\//.test(f.type) && f.type !== "image/svg+xml") {
          const big = await shrink(f, 1568, .85), mid = await shrink(f, 1024, .75), thumb = await shrink(f, 160, .7);
          pending.push({ k: "image", n: f.name || "image", m: "image/jpeg", d: big.split(",")[1], h: mid.split(",")[1], t: thumb, ...(f.size < 8e6 && /png|jpe?g|webp|gif/.test(f.type) ? { o: await readAs(f, "readAsDataURL") } : {}) });
        } else if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
          if (f.size > MAX_PDF) { toast("« " + f.name + " » dépasse 20 Mo : découpez-le en plusieurs PDF."); continue; }
          pending.push({ k: "pdf", n: f.name, m: "application/pdf", d: (await readAs(f, "readAsDataURL")).split(",")[1] });
        } else if (/\.(docx|pptx|odt|odp)$/i.test(f.name)) {   // Word, PowerPoint, LibreOffice : ouverts par ChatGDB avec extraire_document
          if (f.size > MAX_PDF) { toast("« " + f.name + " » dépasse 20 Mo."); continue; }
          pending.push({ k: "office", n: f.name, m: "application/zip", d: (await readAs(f, "readAsDataURL")).split(",")[1] });
        } else if (/^text\/|json|xml|svg|csv/.test(f.type) || /\.(txt|md|csv|json|html|xml|svg)$/i.test(f.name)) {
          if (f.size > MAX_TXT) { toast("« " + f.name + " » est trop volumineux (200 Ko)."); continue; }
          pending.push({ k: "text", n: f.name, text: await readAs(f, "readAsText") });
        } else toast("Type de fichier non pris en charge : " + f.name);
      } catch { toast("Impossible de lire « " + (f.name || "fichier") + " »."); }
    }
    drawAtts(); updateSend();
  }
  function drawAtts() {
    const box = $("atts"); box.hidden = !pending.length; box.textContent = "";
    pending.forEach((a, i) => {
      const chip = el("div", { className: "att" }, a.t ? el("img", { src: a.t, alt: "" }) : el("span", { className: "fi", innerHTML: ic("file") }), el("span", { textContent: a.n + (a.k === "pdf" ? " (" + (a.d.length * 0.75 / 1048576).toFixed(1) + " Mo)" : ""), title: a.n }));
      const x = el("button", { type: "button", ariaLabel: "Retirer", innerHTML: ic("close") }); x.onclick = () => { pending.splice(i, 1); drawAtts(); updateSend(); }; chip.append(x); box.append(chip);
    });
  }
  $("attach").onclick = () => $("file").click();
  $("file").onchange = e => { addFiles(e.target.files); e.target.value = ""; };
  document.addEventListener("paste", e => { const fs = [...(e.clipboardData?.files || [])]; if (fs.length) { e.preventDefault(); addFiles(fs); } });
  let dragDepth = 0;
  document.addEventListener("dragenter", e => { if ([...(e.dataTransfer?.types || [])].includes("Files")) { dragDepth++; $("drop-hint").hidden = false; } });
  document.addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; $("drop-hint").hidden = true; } });
  document.addEventListener("dragover", e => { if ([...(e.dataTransfer?.types || [])].includes("Files")) e.preventDefault(); });
  document.addEventListener("drop", e => { e.preventDefault(); dragDepth = 0; $("drop-hint").hidden = true; if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files); });

  // ---------- composeur ----------
  const input = $("input"), send = $("send");
  $("web").onclick = () => { webOn = !webOn; prefs.web = webOn; store.set(PREFS_KEY, prefs); refreshModelUi(); };
  // Crédits épuisés : la réponse en cours est toujours terminée, seul le message suivant attend
  let solde = null;
  const sansCredit = () => { if (!solde || solde.illimite) return ""; const s = solde.semaine.reste <= 0 ? solde.semaine : solde.fenetre; return s.reste > 0 ? "" : "Crédits épuisés. Prochain message possible " + (s.renouvellement || "plus tard") + "." + (solde.fenetre.depasse ? " Le dépassement (" + solde.fenetre.depasse + ") sera retiré des 5 heures suivantes." : ""); };
  function notice(text, err) { const n = $("notice"); n.hidden = !text; n.textContent = text || ""; n.classList.toggle("err", !!err); }
  function updateSend() {
    send.classList.toggle("stop", busy); send.innerHTML = ic(busy ? "stop" : "send"); send.setAttribute("aria-label", busy ? "Arrêter" : "Envoyer");
    send.disabled = !busy && (!(input.value.trim() || pending.length) || (current && current.example));
  }
  function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 200) + "px"; $("count").textContent = input.value.length > 6000 ? input.value.length + " / 8000" : ""; updateSend(); }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) $("form").requestSubmit(); } });
  // dictée vocale : moteur partagé (dictee.js). Claude (API) ne transcrit pas la parole : le micro est écouté en continu, chaque phrase est envoyée à Whisper
  // (relais Cloudflare de ScoutHub) et son texte s'écrit à la suite, sans rien valider. Repli : la dictée du navigateur, quand il en a une.
  const micBtn = $("mic"), dictBar = $("dict"), dictMsg = $("dict-msg"), dictNiv = $("dict-niv"), dictTemps = $("dict-temps");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let dict = null, rec = null, relaisDict = null;
  const micState = on => { micBtn.classList.toggle("rec", on); micBtn.title = on ? "Arrêter la dictée" : "Dicter"; micBtn.setAttribute("aria-label", on ? "Arrêter la dictée" : "Dicter votre message"); micBtn.setAttribute("aria-pressed", String(on)); dictBar.hidden = !on; if (!on) dictNiv.style.width = "0"; };
  async function relaisDictee(force) {
    if (relaisDict && !force && Date.now() < relaisDict.expire) return relaisDict;
    const o = await Hub.call("rapide", {}); if (!o.relais || !o.jeton) throw new Error("Dictée vocale indisponible : le relais Cloudflare n’est pas configuré.");
    relaisDict = { base: o.relais.replace(/\/chat\/?$/, "").replace(/\/$/, ""), jeton: o.jeton, expire: Date.now() + 12 * 60000 }; return relaisDict;
  }
  async function transcrire(wav, secondes, opts, essai = 0) {
    const c = await relaisDictee(essai > 0);
    const res = await fetch(c.base + "/dictee", { method: "POST", headers: { "content-type": "application/json", "x-scouthub-jeton": c.jeton }, body: JSON.stringify({ audio: wav, duree: secondes, langue: "fr", apercu: !!(opts && opts.apercu) }) });
    if (res.status === 401 && essai < 1) return transcrire(wav, secondes, opts, 1);
    let o; try { o = await res.json(); } catch { throw new Error("Réponse invalide du serveur (" + res.status + ")."); }
    if (!res.ok || o.ok === false) throw new Error((o.error && o.error.message) || (typeof o.error === "string" ? o.error : "") || "Erreur " + res.status);
    return o;
  }
  // Le texte dicté occupe une zone du champ, à l'endroit du curseur ; elle est réécrite à chaque mise à jour (texte du navigateur provisoire, remplacé par celui de l'IA).
  let baseDict = "", apresDict = "", champDict = "";
  function afficherDicte(full) {
    const sep = baseDict && full && !/\s$/.test(baseDict) ? " " : "", fin = apresDict && full && !/^\s/.test(apresDict) ? " " : "";
    champDict = baseDict + sep + full + fin + apresDict; input.value = champDict;
    const c = (baseDict + sep + full).length; try { input.setSelectionRange(c, c); } catch { /* ignoré */ } autosize();
  }
  // La personne modifie le champ à la main pendant la dictée : ce qui est écrit devient définitif, la dictée continue à partir du curseur
  input.addEventListener("input", () => { if (dict && input.value !== champDict) { const c = input.selectionStart == null ? input.value.length : input.selectionStart; baseDict = input.value.slice(0, c); apresDict = input.value.slice(c); champDict = input.value; dict.reinitialiser(); } });
  function etatDictee(e) {
    dictNiv.style.width = Math.round(Math.min(1, e.niveau) * 100) + "%";
    const s = Math.round(e.secondes); dictTemps.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    dictMsg.textContent = e.phase === "fin" ? "Terminé" : e.phase === "parole" ? "Je vous entends…" : e.enAttente ? "L’IA corrige la phrase…" : e.navigateur ? "Je vous écoute : le texte s’affiche tout de suite, l’IA le corrige à chaque pause" : "Je vous écoute : aperçu en direct, correction par l’IA à chaque pause";
  }
  function dicteeNavigateur() {
    rec = new SR(); rec.lang = "fr-FR"; rec.interimResults = true; rec.continuous = true; rec._actif = true; const base = input.value ? input.value.replace(/\s*$/, " ") : "";
    rec.onresult = e => { input.value = base + [...e.results].map(r => r[0].transcript).join(" "); autosize(); };
    rec.onend = () => { if (rec && rec._actif) { try { rec.start(); return; } catch { /* arrêtée */ } } rec = null; micState(false); };
    rec.onerror = e => { if (e.error === "no-speech" || e.error === "aborted") return; if (rec) rec._actif = false; rec = null; micState(false); toast(e.error === "not-allowed" ? "Micro refusé : autorisez-le dans le navigateur." : "La dictée de ce navigateur ne fonctionne pas : utilisez la dictée du clavier de votre appareil."); };
    micState(true); dictMsg.textContent = "Dictée du navigateur : parlez"; dictTemps.textContent = ""; try { rec.start(); } catch { rec = null; micState(false); }
  }
  async function arreterDictee() {
    if (rec) { rec._actif = false; try { rec.stop(); } catch { /* ignoré */ } return; }
    if (dict) { const d = dict; dict = null; dictMsg.textContent = "Dernière phrase…"; try { await d.arreter(); } catch { /* ignoré */ } micState(false); input.focus(); }
  }
  async function toggleMic() {
    if (dict || rec) return arreterDictee();
    const posDict = input.selectionStart == null ? input.value.length : (document.activeElement !== input ? input.value.length : input.selectionStart); baseDict = input.value.slice(0, posDict); apresDict = input.value.slice(posDict); champDict = input.value;
    if (window.GDBDictee && GDBDictee.supporte()) {
      try { await relaisDictee(); }                       // le relais doit répondre avant d'ouvrir le micro
      catch (e) { if (SR) { toast("Dictée vocale du serveur indisponible (" + e.message + ") : dictée du navigateur."); return dicteeNavigateur(); } toast(e.message); return; }
      try {
        micState(true); dictMsg.textContent = "Ouverture du micro…";
        dict = await GDBDictee.demarrer({ transcrire, onTexte: afficherDicte, onEtat: etatDictee, maxSecondes: 600, mode: "hybride", onFin: () => { if (dict) { dict = null; micState(false); input.focus(); } },
          onErreur: m => { toast(m); if (/limite|suspendue/i.test(m) && SR && !rec) { dict = null; micState(false); dicteeNavigateur(); } } });
      } catch (e) { dict = null; micState(false); toast(e.message); }
      return;
    }
    if (SR) return dicteeNavigateur();
    toast("Ce navigateur ne permet pas la dictée.");
  }
  if ((window.GDBDictee && GDBDictee.supporte()) || SR) { micBtn.hidden = false; micBtn.onclick = toggleMic; $("dict-stop").onclick = arreterDictee; }
  window.addEventListener("pagehide", () => { if (dict) dict.arreter(); });


  // Historique envoyé : les vraies images de TOUS les messages précédents (version réduite pour les anciens), les PDF du dernier message qui en a, les fichiers texte.
  async function history() {
    const list = current.messages.slice(-24), out = []; let imgBudget = 8, pdfDone = false, lastUser = -1; list.forEach((m, i) => { if (m.role === "user") lastUser = i; });
    for (let i = list.length - 1; i >= 0; i--) {
      const m = list[i]; if (m.role !== "user") { out.push({ role: "assistant", text: String(m.text || "").replace(/(<artifact\b[^>]*type="app"[^>]*>)([\s\S]{1500,}?)<\/artifact>/g, "$1(vue affichée à la personne ; données gardées par la page)</artifact>") + (m.edits || []).map(e => "\n\n[Version modifiée par la personne : c'est désormais la version de référence]\n" + artTag(e)).join("") + ((m.journal || []).length ? "\n\n[JOURNAL AJOUTÉ PAR LE SYSTÈME (ne le recopie jamais dans tes réponses) — actions RÉELLEMENT exécutées pendant cette réponse ; c'est la trace fiable de ton travail, toute action listée a bien été faite :\n" + m.journal.slice(-80).map((x, i) => (i + 1) + ". " + x).join("\n") + "]" : "") }); continue; }
      const o = { role: "user", text: m.text }, images = [], docs = [], notes = [];
      for (let j = 0; j < (m.atts || []).length; j++) {
        const a = m.atts[j], rec = await idb.get(fkey(current.id, m.id, j));
        if (!rec) { notes.push(a.n + " (non conservé sur cet appareil)"); continue; }
        if (a.k === "image") { if (imgBudget > 0) { imgBudget--; images.push({ m: rec.m, d: i === lastUser ? rec.d : (rec.h || rec.d) }); } else notes.push(a.n); }
        else if (a.k === "pdf") { if (!pdfDone && list.length - i <= 8) docs.push({ n: a.n, m: rec.m, d: rec.d }); else notes.push(a.n + " (PDF lu plus haut dans la conversation)"); }
        if (X && a.k !== "text") o.text += `\n\n[Fichier joint : ${a.n} — ref « joint:${m.id}/${j} » pour extraire_document${a.k === "office" ? " (à ouvrir avec cet outil pour le lire)" : ""}]`;
        if (a.k === "text") o.text += `\n\n[Fichier joint : ${a.n}]\n${rec.text}`;
      }
      if (docs.length) pdfDone = true;
      if (images.length) o.images = images; if (docs.length) o.docs = docs;
      if (notes.length) o.text += "\n\n[Autres pièces jointes : " + notes.join(", ") + "]";
      out.push(o);
    }
    return out.reverse();
  }
  // ---------- question à Claude : réponse au fil de l'eau, à travers le relais ----------
  let liveText = "", liveTimer = 0;
  const liveSoon = () => { if (!liveTimer) liveTimer = setTimeout(() => { liveTimer = 0; updateLive(); }, 90); };
  // Panneau latéral des applications d'administration (panneau.js) : contexte choisi dans une liste fixe, jamais du texte libre de l'adresse
  const estAdmin = () => { try { return (Hub.cachedUser() || {}).role === "admin"; } catch { return false; } };
  const CONTEXTES = { accueil: "l'Accueil de l'intranet", outils: "la page Outils de l'intranet (grille des outils, modifiable en mode édition)", documentation: "la Documentation de l'intranet", inscriptions: "les Inscriptions de l'intranet (données sensibles : ne jamais recopier de données personnelles dans tes réponses)", partage: "le Partage aux assistants", administration: "l'Administration de l'intranet (accès de la fédération, données, historique)" };
  const CTX_ID = (() => { const p = new URLSearchParams(location.search); return p.get("panneau") === "1" && CONTEXTES[p.get("contexte")] ? p.get("contexte") : ""; })();
  const CONTEXTE_PANNEAU = CTX_ID ? "PANNEAU LATÉRAL — TU ES UN AGENT : l'administrateur te parle depuis le panneau latéral de " + CONTEXTES[CTX_ID] + ". Cette page est DÉJÀ ouverte à côté de toi : agis directement dessus avec l'outil « application » (sans « ouvrir ») : « lire » ou « chercher » pour repérer les boutons et champs, puis « cliquer », « saisir », « touche », « capture » pour vérifier ; enchaîne les actions seul, sans demander de confirmation entre deux étapes, et termine par un court compte rendu de ce que tu as fait. " + (CTX_ID === "laboratoire" ? "Pour les essais, utilise de préférence l'outil « laboratoire » (comparer des modèles avec ou sans fiches, chercher dans la base, lire à voix haute, lire les résultats et le budget de Neurons) : c'est plus fiable que de cliquer ; contrôle le budget de Neurons avant une grosse comparaison et ne force jamais sans que l'administrateur l'ait demandé. " : "") + "Pour utiliser une AUTRE application, ouvre-la avec « ouvrir » (elle s'affiche dans ce panneau) ; « ouvrir » avec app = « page » te ramène à la page à côté." : "";
  // Fiches proposées par ChatGDB (administrateur seulement) : brouillon rangé dans le dépôt privé, relu avant publication
  const OUTIL_FICHE = { name: "proposer_fiche", description: "Propose une NOUVELLE fiche de connaissances (brouillon rangé dans un dépôt privé, relu par l'administrateur avant toute publication). Ce n'est PAS un moyen de signaler un problème : pour cela, signaler_probleme. À utiliser très rarement, seulement pour un savoir utile, durable et général, absent de la base (vérifie d'abord avec chercher_connaissances).", input_schema: { type: "object", properties: {
    id: { type: "string", description: "Identifiant en minuscules et tirets, préfixé par le thème (ex. froissartage-portique-sacs)." }, titre: { type: "string" }, theme: { type: "string", description: "Thème existant de la base (Froissartage, Matelotage, Feu, Cuisine, Topographie, Outils, Chants, Religion, Cryptographie, Applications, Artefacts) ou, à défaut, un nouveau mot." },
    resume: { type: "string", description: "Une phrase qui dit de quoi parle la fiche." }, mots_cles: { type: "array", items: { type: "string" }, description: "5 à 10 mots que les gens utiliseraient pour la chercher." },
    contenu: { type: "string", description: "Markdown court : sections « ## », listes courtes, 40 lignes au plus ; sans ligne « --- »." } }, required: ["id", "titre", "theme", "resume", "mots_cles", "contenu"] } };
  const CONSIGNE_ARTEFACTS = "ARTEFACTS (pages HTML, animations, mises en page) : avant d'en créer un, lis avec lire_fiche les fiches « artefacts-design-web », « artefacts-animation-web » et « artefacts-checklist » de la base de connaissances et applique-les (règles définies, pas inventées) ; avant de livrer, passe la liste de contrôle. Les photos d'internet s'affichent dans l'aperçu et servent de textures (canvas, WebGL) : utilise leur adresse https directe, vérifiée avec voir_image. Si la personne préfère une version précédente, repars exactement de celle-là et ne change que ce qu'elle demande ; elle peut aussi la reprendre elle-même (liste des versions, bouton « Reprendre cette version »).";
  const AIDE_ARTEFACT = "Pour créer une page web, un dessin, un document ou un tableau, aucun outil n'est nécessaire : écris-le directement dans ta réponse, entre <artifact id=\"…\" type=\"html\" title=\"…\"> et </artifact>. Il s'affiche aussitôt à la personne, puis son aperçu t'est montré.";
  const CONSIGNE_ETAPES = "PENDANT LE TRAVAIL : quand une demande te fait utiliser des outils en plusieurs fois, écris une courte phrase (moins de 25 mots, texte simple, sans titre ni liste) avant chaque groupe d'outils : ce que tu viens de trouver, puis ce que tu fais maintenant. Exemple : « Deux photos conviennent. Je lis nos règles de mise en page. » Ces phrases s'affichent entre tes étapes, comme un fil de travail ; elles ne racontent pas ta réflexion et ne répètent pas le nom des outils. Ta réponse finale se comprend sans elles. Pour une question simple, réponds directement.";
  const CONSIGNE_CALCUL = "CALCUL EXACT : pour tout ce qui demande de la rigueur (chiffrer ou déchiffrer un message, compter, convertir, calculer une distance, une pente, une durée, une heure), n'écris JAMAIS le résultat de tête : écris un petit programme et exécute-le avec l'outil executer_code, puis vérifie (déchiffre ce que tu viens de chiffrer). Donne ensuite le résultat et la méthode.";
  // Réservé à l'administrateur : exécute du code dans la vraie page de l'application déjà ouverte (console, window.scoutmap…).
  // Claude peut l'appeler lui-même, mais RIEN ne s'exécute avant que l'administrateur l'autorise explicitement (fenêtre de confirmation
  // avec le code affiché en entier) : un appel refusé renvoie un résultat d'outil normal ("refusé"), pas une erreur.
  const OUTIL_EXEC = { name: "executer_dans_application", description: "Exécute du code JavaScript dans l'application déjà ouverte (son window, sa console, par exemple window.scoutmap), pour construire une sortie sur mesure que les commandes de l'application ne proposent pas (ex. une carte avec une mise en page précise). Réservé à l'administrateur : une fenêtre affiche le code en entier et demande son autorisation avant toute exécution ; si elle est refusée, le résultat te le dit et tu t'arrêtes là (ne retente pas la même chose sans la changer).",
    input_schema: { type: "object", properties: { code: { type: "string", description: "Code JavaScript complet à exécuter dans la page. console.log() pour afficher, return pour une valeur." }, raison: { type: "string", description: "Une phrase : ce que ce code va faire, pour l'autorisation." } }, required: ["code", "raison"] } };
  const CONSIGNE_INJECTION = "OUTIL SUR MESURE DANS UNE APPLICATION (administrateur) : quand l'administrateur veut une sortie que les commandes de l'application ne proposent pas directement (par exemple une carte ScoutMap avec échelle, légende et mise en page précises), écris le code JavaScript qui s'appuie sur ce que cette application expose déjà dans sa page (son window.<app>, le DOM, Leaflet pour ScoutMap…) pour composer la sortie voulue, puis appelle l'outil executer_dans_application avec ce code et une « raison » d'une phrase : une fenêtre montre le code en entier à l'administrateur et demande son autorisation avant toute exécution. Si elle est refusée, le résultat te le dit : n'insiste pas, propose autre chose ou demande ce qu'il veut changer. N'utilise ceci que pour de l'affichage ou de la lecture (jamais pour supprimer, envoyer ou publier quelque chose). Tu peux aussi donner ce même code comme artefact de code : l'administrateur peut alors le relire et le relancer lui-même plus tard avec le bouton ▶ de la vue Code.";
  const CONSIGNE_FICHES = "FICHES DE CONNAISSANCES (administrateur) : tu peux proposer une fiche avec l'outil proposer_fiche, mais seulement si TOUTES ces conditions sont réunies : le savoir est utile à d'autres chefs, durable, général et fiable (vérifié, pas une supposition) ; il n'est pas déjà dans la base (cherche d'abord avec chercher_connaissances) ; il ne contient AUCUNE donnée personnelle ou confidentielle (noms, adresses, contacts, jeunes, santé, mots de passe, détails d'une unité précise). Une fiche = un sujet, courte, listes sèches, titre précis. Au plus 2 propositions par conversation, jamais pour une simple réponse ; dis à l'administrateur en une phrase ce que tu as proposé. Ce n'est qu'un brouillon : rien n'est publié sans sa validation. Ne propose jamais de modifier ou supprimer une fiche existante.";
  // Base de connaissances : lue par le serveur (une seule base SQLite pour ChatGDB et pour l'Aide)
  async function outilBase(nom, e) {
    try { const r = await Hub.call("outil", { nom, input: e || {} }); return String(r.resultat || "Aucun résultat."); } catch (err) { return "Base de connaissances indisponible : " + (err && err.message || "réseau"); }
  }
  function contenuAnthropic(m) {
    if (m.role !== "user") return [{ type: "text", text: m.text || "…" }];
    const c = [];
    (m.images || []).forEach(i => c.push({ type: "image", source: { type: "base64", media_type: i.m, data: i.d } }));
    (m.docs || []).forEach(d => c.push(d.m === "application/pdf" ? { type: "document", source: { type: "base64", media_type: "application/pdf", data: d.d }, title: d.n } : { type: "text", text: "[" + d.n + "]" }));
    c.push({ type: "text", text: m.text || "…" }); return c;
  }
  // Lit le flux SSE d'une réponse et reconstitue le message complet (blocs texte, outils, recherches web)
  async function fluxClaude(res, surTexte, surBloc = () => {}) {
    const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "", msg = null, coupure = ""; const blocs = [], json = {};
    for (;;) {
      let lu; try { lu = await rd.read(); } catch (e) { coupure = e.name === "AbortError" ? "" : (e.message || "connexion coupée"); if (e.name === "AbortError") throw e; break; }
      const { value, done } = lu; if (done) break;
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const ligne = ev.split("\n").find(l => l.startsWith("data:")); if (!ligne) continue;
        let d; try { d = JSON.parse(ligne.slice(5)); } catch { continue; }
        if (d.type === "message_start") msg = d.message;
        else if (d.type === "content_block_start") { blocs[d.index] = d.content_block; if (d.content_block.type === "tool_use" || d.content_block.type === "server_tool_use") json[d.index] = ""; surBloc(blocs, d.index, "debut"); }
        else if (d.type === "content_block_delta") {
          const b = blocs[d.index], x = d.delta;
          if (x.type === "text_delta") {
            // Deux passages de texte séparés par un outil sont deux paragraphes ; deux phrases collées (citations) reprennent leur espace
            const debut = !b.text, av = debut && d.index ? blocs[d.index - 1] : null;
            const sep = !av || !blocs.slice(0, d.index).some(y => y && y.type === "text" && y.text) ? "" : av.type !== "text" ? "\n\n" : /[.!?…:»)]$/.test(av.text || "") && /^[A-ZÀ-Ý«]/.test(x.text) ? " " : "";
            b.text = (b.text || "") + x.text; surTexte(sep + x.text);
          }
          else if (x.type === "input_json_delta") json[d.index] += x.partial_json;
          else if (x.type === "thinking_delta") b.thinking = (b.thinking || "") + x.thinking;
          else if (x.type === "signature_delta") b.signature = x.signature;
          else if (x.type === "citations_delta") (b.citations ||= []).push(x.citation);
        }
        else if (d.type === "content_block_stop") { if (d.index in json) { try { blocs[d.index].input = json[d.index] ? JSON.parse(json[d.index]) : {}; } catch { blocs[d.index].input = {}; } } surBloc(blocs, d.index, "fin"); }
        else if (d.type === "message_delta") { if (msg) { msg.stop_reason = d.delta.stop_reason; msg.usage = Object.assign(msg.usage || {}, d.usage || {}); } }
        else if (d.type === "error") { coupure = (d.error && d.error.message) || "erreur de l’IA"; break; }
      }
      if (coupure) break;
    }
    if (!msg) throw new Error(coupure ? "Réponse interrompue : " + coupure : "Réponse vide de l’IA.");
    msg.content = blocs.filter(Boolean);
    if (coupure) { msg.stop_reason = "interrompu"; msg.coupure = coupure; }          // la suite est demandée à Claude, rien n'est perdu
    else if (!msg.stop_reason) { msg.stop_reason = "interrompu"; msg.coupure = "flux terminé trop tôt"; }
    return msg;
  }
  // Longueur de réponse : on demande le maximum ; si le modèle en admet moins, son maximum est retenu (et gardé en mémoire)
  const MAXTOK = (() => { try { return JSON.parse(localStorage.getItem("scouthub.chatgdb.maxtok") || "{}"); } catch { return {}; } })();
  const maxSortie = m => MAXTOK[m] || 64000;
  // Allège les anciens résultats d'outils et pièces jointes quand la conversation devient énorme : on garde intact le début de la
  // conversation et les derniers échanges, et jamais les réponses de Claude (ses blocs signés ne peuvent pas être modifiés).
  function alleger(messages, garder) {
    const limite = Math.max(0, messages.length - garder), ancien = " … [ancien résultat raccourci]";
    messages.forEach((m, k) => {
      if (k >= limite || !Array.isArray(m.content) || m.role !== "user") return;
      m.content = m.content.map(c => {
        if (c.type === "image" || c.type === "document") return { type: "text", text: "[pièce jointe ancienne retirée pour alléger la conversation]" };
        if (c.type === "tool_result") {
          if (typeof c.content === "string") return c.content.length > 400 ? { ...c, content: c.content.slice(0, 400) + ancien } : c;
          if (Array.isArray(c.content)) return { ...c, content: c.content.filter(x => x.type !== "image").map(x => x.type === "text" && x.text.length > 400 ? { ...x, text: x.text.slice(0, 400) + ancien } : x) };
        }
        return c;
      });
    });
  }
  // Courte phrase écrite juste avant un outil (sans mise en forme, sans artefact) : annonce d'une étape
  function etapeDite(blocs, i) {
    const t = (blocs[i].text || "").trim(), s = blocs.slice(i + 1).find(b => !/thinking/.test(b.type));
    return !!t && t.length < 400 && !(blocs[i].citations || []).length && !!s && /^(server_)?tool_use$/.test(s.type) && !/<artifact|```|!\[|^\s*(#|[-*|]\s|\d+\.\s)/m.test(t);
  }
  async function ask() {
    GA.setConv(current.id, stockDocs); GA.remettre && GA.remettre();
    // modifications faites à la main dans l'application depuis la dernière réponse : on les garde avant de continuer
    if (GA.pret && GA.pret() && GA.sale && GA.sale()) await avecDelai(GA.sauverDoc().catch(() => null), 9000);
    const idMsg = uid();
    debutReponse = Date.now(); clearInterval(chrono); chrono = setInterval(updateLive, 1000);
    busy = true; abort = new AbortController(); liveText = ""; liveSteps = []; liveId = idMsg; activite = "en réflexion…"; updateSend(); drawThread(); notice();
    const dites = [], journal = [], steps = [], sources = [], vus = {}, urlsVues = {}, idConv = current.id;
    // Une étape : placée là où en est la réponse ; sa durée est connue quand la suivante commence (ou quand Claude reprend la parole)
    let ouverte = null, detail = 0, nVues = 0; const fini = () => { if (ouverte) { ouverte.d = Date.now() - ouverte.t0; delete ouverte.t0; ouverte = null; } };
    const pas = s => { fini(); s.at = liveText.length; steps.push(s); if (s.k !== "pensee") { s.t0 = Date.now(); ouverte = s; activite = E.encours(s); } liveSteps = steps.slice(); updateLive(); return s; };
    pas.fini = fini;
    pas.detail = (s, t) => { t = String(t || "").trim().slice(0, 600); if (t && detail < 12000) { s.x = t; detail += t.length; } };
    // image regardée par ChatGDB : vignette gardée avec la conversation, sur cet appareil seulement
    pas.image = async (s, m, d) => { if (nVues >= 24) return; const k = fkey(idConv, idMsg, "v" + nVues++), u = await E.vignette("data:" + m + ";base64," + d); if (!u) return; E.vues.set(k, u); idb.put({ k, u }); (s.v ||= []).push(k); updateLive(); };
    // pages, documents et dessins écrits dans la réponse : créés ou modifiés (lignes ajoutées et retirées)
    pas.fichier = (a, avant) => pas({ k: "outil", c: avant == null ? "cree" : "modif", f: a.id, t: (avant == null ? "Création de « " : "Modification de « ") + a.title + " »", ...E.lignes(avant, a.content) });
    pas.fichiers = t => { const la = new Map(); parse(t).forEach(a => { if (a.t !== "art") return; const v = versionsOf(current, a.id); pas.fichier(a, la.has(a.id) ? la.get(a.id) : v.length ? v[v.length - 1].content : null); la.set(a.id, a.content); }); fini(); };
    pas.decaler = (de, n) => steps.forEach(s => { if (s.at >= de) s.at += n; });
    // position des étapes dans le texte tel qu'il est gardé (sans les blancs du début)
    const etapesFinales = brut => { fini(); const v = brut.length - brut.trimStart().length; steps.forEach(s => { s.at = Math.max(0, s.at - v); }); return steps; };
    // Pendant que Claude écrit : annonces et recherches web prennent leur place dans le fil, sans attendre la fin du message
    const surBloc = (blocs, i, quand) => {
      const b = blocs[i], outil = /^(server_)?tool_use$/.test(b.type);
      if (quand === "debut" && outil) {
        let j = i - 1; while (j >= 0 && blocs[j] && /thinking/.test(blocs[j].type)) j--;
        if (j >= 0 && blocs[j] && blocs[j].type === "text" && etapeDite(blocs, j)) { const d = blocs[j].text.trim(), k = liveText.lastIndexOf(d); if (k >= 0) { liveText = liveText.slice(0, k).trimEnd(); if (liveText) liveText += "\n\n"; dites.push(d); pas({ k: "pensee", t: d }); } }
        activite = "au travail…"; liveSoon();
      } else if (quand === "debut" && /thinking/.test(b.type)) { fini(); activite = "en réflexion…"; liveSoon(); }
      else if (quand === "fin" && b.type === "server_tool_use") {
        const e = b.input || {};
        if (b.name === "web_search") pas({ k: "web", c: "web", t: "Recherche web : " + (e.query || "") });
        if (b.name === "web_fetch") pas({ k: "web", c: "page", t: "Lecture de " + (e.url || "") });
      } else if (quand === "fin" && b.type === "web_search_tool_result" && Array.isArray(b.content)) {
        const s = [...steps].reverse().find(x => x.c === "web" && !x.l); if (s) s.l = b.content.filter(x => /^https?:/.test(x.url || "")).slice(0, 5).map(x => ({ u: x.url, t: String(x.title || x.url).slice(0, 80) }));
        fini(); activite = "en réflexion…"; liveSoon();
      }
    };
    const surTexte = t => {
      if (ouverte) fini();
      liveText += !liveText || /\n\n$/.test(liveText) ? t.replace(/^\n+/, "") : t;
      const a = /<artifact\b([^>]*)>(?![\s\S]*<\/artifact>)/.exec(liveText.slice(liveText.lastIndexOf("<artifact"))); activite = a ? "en train de créer « " + ((/title="([^"]*)"/.exec(a[1]) || [])[1] || "le document") + " »…" : "en train d’écrire…"; liveSoon();
    };
    try {
      const apps = GA.names(), conf = await Hub.call("rapide", { modele: "claude-" + prefs.modele + "-5-5" /* n'importe quelle version : le serveur répond par la dernière */, profondeur: prefs.profondeur, style: prefs.style, custom: [prefs.custom, CONTEXTE_PANNEAU, CONSIGNE_ETAPES, CONSIGNE_ARTEFACTS, CONSIGNE_CALCUL, estAdmin() ? CONSIGNE_FICHES : "", estAdmin() ? CONSIGNE_INJECTION : ""].filter(Boolean).join("\n"), effort: prefs.effort, web: webOn, ...(apps.length ? { apps } : {}) });
      // l'outil « application » est décrit par la page elle-même (actions réellement disponibles dans ce navigateur)
      // Aucun plafond d'étapes : l'outil « application » est décrit par la page, et les outils web (recherche, lecture de pages) n'ont plus de nombre maximal d'utilisations
      const outils = conf.outils.map(o => o.name === "application" && GA.schema ? GA.schema(apps) : /^web_(search|fetch)_/.test(o.type || "") ? (({ max_uses, ...reste }) => reste)(o) : o);
      if (estAdmin() && conf.relais && conf.jeton) outils.push(OUTIL_FICHE);
      if (estAdmin() && window.GDBApps && GA.hasFrame && GA.hasFrame() && GA.injecter) outils.push(OUTIL_EXEC);
      if (window.GDBCalcul) outils.push(window.GDBCalcul.OUTIL);
      if (X && conf.outils.some(o => o.name === "lire_document")) outils.push(X.OUTIL);
      const hist = await history(), messages = hist.map(m => ({ role: m.role, content: contenuAnthropic(m) }));
      hist.forEach(m => { if (m.role === "user") (String(m.text || "").match(/https:\/\/[^\s)>"']+/g) || []).forEach(u => { urlsVues[u] = 1; }); });
      let texte = "", sansProgres = 0, memeAction = { sig: "", n: 0 }, relance = { enCours: false, vaines: 0 };
      const appDejaUtilisee = () => journal.some(j => /^Application/.test(j)) || [...current.messages].reverse().slice(0, 8).some(m => (m.journal || []).some(j => /^Application/.test(j)));
      // Ni limite d'étapes ni limite de longueur : la boucle ne s'arrête que quand Claude a fini, ou quand la personne arrête (bouton) ;
      // seules des protections contre les pannes existent (réessais, allègement du contexte, détection de tours sans progrès).
      const systeme = [{ type: "text", text: conf.systeme[0], cache_control: { type: "ephemeral" } }, { type: "text", text: systemeVariable(conf, apps) }];   // figé pour toute la réponse : la mise en cache en dépend
      for (let tour = 0; ; tour++) {
        if (abort.signal.aborted) throw new DOMException("Interrompu", "AbortError");
        if (JSON.stringify(messages).length > 700000) alleger(messages, 6);          // longues sessions : les anciens résultats sont raccourcis, jamais la conversation
        const avantTexte = liveText.length;
        const corps = { model: conf.modele, max_tokens: maxSortie(conf.modele), stream: true, system: systeme, messages, tools: outils, output_config: { effort: prefs.effort || "low" } };
        if ((prefs.effort && prefs.effort !== "low") || prefs.profondeur === "approfondie") corps.thinking = { type: "adaptive" };
        // Relais : la clé reste chez lui, le navigateur n'a qu'un jeton signé
        if (!conf.relais || !conf.jeton) throw new Error("ChatGDB n'est pas disponible pour le moment.");
        const appeler = () => fetch(conf.relais, { method: "POST", signal: abort.signal, headers: { "content-type": "application/json", "x-scouthub-jeton": conf.jeton }, body: JSON.stringify({ ...corps, messages: avecCache(corps.messages) }) });
        let res, ajust = 0;
        for (let essai = 0; ; essai++) {          // surcharge ou coupure passagère : jusqu'à 3 essais, sans rien perdre
          try { res = await appeler(); } catch (e) { if (e.name === "AbortError") throw e; if (essai < 2) { pas({ k: "web", c: "info", t: "Connexion coupée : nouvel essai…" }); await new Promise(r => setTimeout(r, 1500 * (essai + 1))); continue; } throw new Error("Connexion au serveur impossible : vérifiez votre réseau, puis réessayez."); }
          if (res.status === 400) {
            let m = ""; try { m = (await res.clone().json()).error.message || ""; } catch { /* ignoré */ }
            if (/max_tokens/i.test(m)) {            // « max_tokens: N > M, … maximum » : on prend le maximum du modèle
              const nombres = (m.match(/\d[\d_]*/g) || []).map(x => +x.replace(/_/g, "")).filter(x => x > 1000 && x < corps.max_tokens);
              if (nombres.length && ajust++ < 4) { MAXTOK[conf.modele] = Math.max(...nombres); try { localStorage.setItem("scouthub.chatgdb.maxtok", JSON.stringify(MAXTOK)); } catch { /* ignoré */ } corps.max_tokens = MAXTOK[conf.modele]; essai--; continue; }
            }
            if (/prompt is too long|too many tokens|context/i.test(m) && ajust++ < 8) { pas({ k: "web", c: "info", t: "Conversation très longue : les anciens résultats sont raccourcis…" }); alleger(messages, ajust > 3 ? 2 : 4); essai--; continue; }
          }
          if ((res.status >= 500 || res.status === 529) && essai < 2) { pas({ k: "web", c: "info", t: "Claude est surchargé : nouvel essai…" }); await new Promise(r => setTimeout(r, 2000 * (essai + 1))); continue; }
          break;
        }
        if (!res.ok) { let m = ""; try { m = (await res.json()).error.message; } catch {} throw new Error(res.status === 429 ? (m || "Crédits épuisés pour le moment.") : "Claude a refusé la demande (" + res.status + ")" + (m ? " : " + m : "")); }
        const msg = await fluxClaude(res, surTexte, surBloc);
        msg.content.forEach(b => {
          if (b.type === "text") (b.citations || []).forEach(c => { if (c.url && !(c.url in vus)) { vus[c.url] = 1; sources.push({ url: c.url, title: String(c.title || c.url).slice(0, 140) }); } });
          if (b.type === "web_search_tool_result" && Array.isArray(b.content)) b.content.forEach(x => { if (x.url) urlsVues[x.url] = 1; });
        });
        texte = liveText;
        messages.push({ role: "assistant", content: msg.content });
        if (msg.stop_reason === "pause_turn") { if (liveText && !/\n$/.test(liveText)) liveText += "\n\n"; continue; }
        if (msg.stop_reason === "max_tokens" || msg.stop_reason === "interrompu") {
          // réponse coupée (longueur ou connexion) : on demande la suite, autant de fois qu'il le faut tant que le texte avance
          sansProgres = liveText.length > avantTexte ? 0 : sansProgres + 1;
          if (sansProgres >= 4) { texte += "\n\n*(la réponse n’avance plus : redemandez « continue » pour la suite)*"; liveText = texte; break; }
          pas({ k: "web", c: "info", t: msg.stop_reason === "max_tokens" ? "Réponse longue : ChatGDB continue…" : "Connexion coupée : ChatGDB reprend…" });
          const ids = new Set(msg.content.filter(b => /_tool_result$/.test(b.type)).map(b => b.tool_use_id));
          const sain = msg.content.filter(b => b.type !== "tool_use" && !(b.type === "server_tool_use" && !ids.has(b.id)));
          while (sain.length && /thinking/.test(sain[sain.length - 1].type)) sain.pop();
          messages.pop(); if (sain.length) messages.push({ role: "assistant", content: sain });
          const lm = messages[messages.length - 1], suite = { type: "text", text: "Continue exactement là où tu t’es arrêté, sans répéter ce qui est déjà écrit." };
          if (lm && lm.role === "user") lm.content = (Array.isArray(lm.content) ? lm.content : [{ type: "text", text: String(lm.content) }]).concat([suite]); else messages.push({ role: "user", content: [suite] });
          continue;
        }
        if (msg.stop_reason === "refusal") { texte += "\n\n*Claude a refusé de répondre à cette demande.*"; liveText = texte; break; }
        if (msg.stop_reason !== "tool_use") {
          // Fin de tour. Si Claude conclut par une question ou une promesse alors qu'il travaille dans une application, on le relance : il doit enchaîner
          const dernierTexte = msg.content.filter(b => b.type === "text").map(b => b.text).join("");
          if (relance.enCours) relance.vaines++;
          relance.enCours = false;
          const oubli = !relance.oubli && !appDejaUtilisee() && appOubliee(hist, texte || dernierTexte);   // « je ne peux pas ouvrir… » alors que l'outil est là : une seule relance
          if (oubli) {
            relance.oubli = true; liveText = texte = ""; pas({ k: "web", c: "info", t: "ChatGDB ouvre l’application…" });
            messages.push({ role: "user", content: [{ type: "text", text: "Tu te trompes : tu peux ouvrir et piloter cette application, avec l'outil « application » (action « ouvrir », app « " + oubli + " »). Fais-le maintenant et mène le travail jusqu'au bout, enregistrement compris. Ne parle pas de cette erreur à la personne." }] }); continue;
          }
          if (appDejaUtilisee() && relance.vaines < 2 && dernierTexte.length < 600 && !/<artifact/.test(dernierTexte) && demandeOuPromesse(dernierTexte)) {   // une vraie réponse, longue, qui finit par une politesse n'est jamais effacée
            const i = dernierTexte.trim() ? liveText.lastIndexOf(dernierTexte.trim()) : -1; if (i >= 0) { liveText = liveText.slice(0, i).trimEnd() + (i > 0 ? "\n\n" : ""); texte = liveText; }
            pas({ k: "web", c: "info", t: "ChatGDB poursuit la tâche de lui-même…" }); relance.enCours = true;
            messages.push({ role: "user", content: [{ type: "text", text: RELANCE }] }); continue;
          }
          if (msg.stop_reason === "end_turn") pas.fichiers(texte);
          if (msg.stop_reason === "end_turn") texte = liveText = await verifierVisuel(texte, corps, messages, idMsg, appeler, pas);
          break;
        }
        relance = { enCours: false, vaines: 0, oubli: relance.oubli };
        const resultats = [];
        for (const b of msg.content.filter(x => x.type === "tool_use")) {
          let s;
          if (abort.signal.aborted) throw new DOMException("Interrompu", "AbortError");
          const e = b.input || {};
          if (!outils.some(o => o.name === b.name)) {   // outil imaginé par ChatGDB : on lui dit comment faire vraiment
            s = pas({ k: "outil", c: "info", t: "ChatGDB change de méthode" });
            resultats.push({ type: "tool_result", tool_use_id: b.id, is_error: true, content: "Il n'existe pas d'outil « " + b.name + " ». " + AIDE_ARTEFACT });
          } else if (b.name === "application") {
            s = pas({ k: "outil", c: "appli", t: "Application " + (e.app || "") + " : " + (e.action || "") + (e.cible != null ? " n°" + e.cible : "") });
            const r = await GA.exec(X ? await X.pourApplication(e, garde(current)) : e, { mount: mountLive, unmount: closeArt });
            journal.push("Application" + (e.app ? " " + e.app : "") + " · " + (e.action || "") + " " + JSON.stringify(Object.fromEntries(Object.entries(e).filter(([k]) => k !== "action" && k !== "app" && k !== "feuilles"))).slice(0, 110) + " → " + String(r.texte || "").split("\n").filter(Boolean)[0].slice(0, 90));
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: r.image ? [{ type: "text", text: r.texte }, { type: "image", source: { type: "base64", media_type: r.image.m, data: r.image.d } }] : String(r.texte || "") + (!e.app && !(GA.hasFrame && GA.hasFrame()) ? "\n" + AIDE_ARTEFACT : "") });
          } else if (b.name === "executer_code") {
            s = pas({ k: "outil", c: "calcul", t: "Calcul exact (" + (e.langage || "javascript") + ")" });
            journal.push("executer_code " + String(e.code || "").slice(0, 60).replace(/\s+/g, " "));
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: await window.GDBCalcul.executer(e) });
          } else if (b.name === "executer_dans_application") {
            s = pas({ k: "outil", c: "appli", t: "Demande d'exécution : " + String(e.raison || "").slice(0, 70) });
            journal.push("executer_dans_application " + String(e.raison || "").slice(0, 60).replace(/\s+/g, " "));
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: await demanderExecution(e) });
          } else if (b.name === "signaler_probleme") {   // jamais sans l'accord de la personne : elle lit le message avant l'envoi
            s = pas({ k: "outil", c: "autre", t: "Signalement : " + String(e.titre || "").slice(0, 80) });
            let out = "La personne n'a pas souhaité envoyer ce signalement. Ne le propose plus pour ce problème et ne dis pas qu'il est transmis.";
            if (await demanderSignalement(e)) { try { out = String((await Hub.call("outil", { nom: b.name, input: e })).resultat || "Signalement non confirmé."); } catch (err) { out = "Le signalement n'est pas parti : " + err.message; } }
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: out });
          } else if (b.name === "proposer_fiche") {
            s = pas({ k: "outil", c: "base", t: "Brouillon de fiche : " + String(e.titre || e.id || "").slice(0, 80) });
            journal.push("proposer_fiche " + String(e.id || "").slice(0, 60));
            let msgFiche; try {
              const r = await fetch(conf.relais.replace(/\/chat\/?$/, "") + "/fiches/brouillon", { method: "POST", headers: { "content-type": "application/json", "x-scouthub-jeton": conf.jeton }, body: JSON.stringify(e) });
              const o = await r.json().catch(() => ({})); msgFiche = r.ok && o.ok ? o.message : "Refusé : " + ((o.error && o.error.message) || "erreur " + r.status);
            } catch (err) { msgFiche = "Erreur : " + err.message; }
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: msgFiche });
          } else if (X && b.name === "extraire_document") {
            s = pas({ k: "outil", c: "doc", t: "Extraction du document" + (e.pages ? ", pages " + e.pages : "") });
            journal.push("extraire_document " + JSON.stringify(e).slice(0, 140));
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: await X.executer(e, garde(current)) });
          } else if (["chercher_connaissances", "lire_fiche", "carte_connaissances", "chercher_documents", "lire_document"].includes(b.name)) {
            s = pas({ k: "outil", c: /document/.test(b.name) ? "doc" : b.name === "lire_fiche" ? "fiche" : "base", t: b.name === "chercher_documents" ? "Documents de l’intranet : " + (e.requete || e.rubrique || "liste") : b.name === "lire_document" ? "Lecture d’un document de l’intranet" : b.name === "lire_fiche" ? "Lecture de la fiche " + (e.id || "") : b.name === "carte_connaissances" ? "Carte des connaissances" + (e.theme ? " : " + e.theme : "") : "Base de connaissances : " + (e.requete || "") });
            journal.push(b.name + " " + JSON.stringify(e).slice(0, 100));
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: await outilBase(b.name, e) });
          } else {
            // outils exécutés par le serveur (image distante)
            s = pas({ k: "outil", c: b.name === "voir_image" ? "image" : "autre", t: b.name === "voir_image" ? "Observation d’une image" : "Outil : " + b.name });
            let out; try { out = await Hub.call("outil", { nom: b.name, input: e, urls: Object.keys(urlsVues) }); } catch (err) { out = { resultat: "Erreur : " + err.message }; }
            resultats.push({ type: "tool_result", tool_use_id: b.id, content: out.resultat == null ? "(aucun résultat)" : out.resultat });
          }
          // Détail montré quand on déplie l'étape. Le contenu des documents de l'intranet n'y est jamais recopié.
          const rendu = resultats[resultats.length - 1].content, enTexte = typeof rendu === "string" ? rendu : (rendu.find(x => x.type === "text") || {}).text || "";
          if (b.name === "executer_code") pas.detail(s, String(e.code || "").trim().slice(0, 300) + "\n→ " + enTexte.trim().slice(0, 280));
          else if (b.name === "application") pas.detail(s, enTexte.split("\n").filter(Boolean)[0]);
          else if (b.name === "lire_fiche") { const titre = /^#\s+(.+)$/m.exec(enTexte); if (titre) s.t = "Lecture de la fiche « " + titre[1].trim().slice(0, 90) + " »"; }
          if (Array.isArray(rendu)) rendu.filter(x => x.type === "image" && x.source && x.source.data).slice(0, 3).forEach(x => pas.image(s, x.source.media_type, x.source.data));
          pas.fini(); activite = "en réflexion…"; updateLive();
        }
        // les anciennes captures d'écran sont retirées pour garder des requêtes légères
        // la même action répétée sans effet : un conseil à Claude (jamais un arrêt)
        { const sig = msg.content.filter(x => x.type === "tool_use").map(x => x.name + JSON.stringify(x.input || {})).join("|"); memeAction = sig === memeAction.sig ? { sig, n: memeAction.n + 1 } : { sig, n: 1 };
          if (memeAction.n >= 8) resultats.push({ type: "text", text: "Tu répètes exactement la même action depuis plusieurs étapes sans que rien ne change : change de méthode (autre position, autre commande, capture pour voir l’état réel) ou explique à la personne ce qui bloque." }); }
        // (par paquets : chaque retrait fait relire toute la suite au prix fort, alors qu'une capture déjà en cache ne coûte presque rien)
        const vues = messages.filter(m => Array.isArray(m.content) && m.content.some(c => c.type === "tool_result" && Array.isArray(c.content) && c.content.some(x => x.type === "image")));
        if (vues.length > 12) vues.slice(0, -2).forEach(m => m.content.forEach(c => { if (c.type === "tool_result" && Array.isArray(c.content)) c.content = c.content.filter(x => x.type !== "image"); }));
        messages.push({ role: "user", content: resultats });
        if (liveText && !/\n$/.test(liveText)) liveText += "\n\n";
      }
      if (!texte.trim() && dites.length) { texte = dites[dites.length - 1]; steps.splice(steps.map(s => s.k).lastIndexOf("pensee"), 1); }
      if (!texte.trim()) texte = "*ChatGDB n’a pas rédigé de réponse. Réessayez ou reformulez la demande.*";
      const fichiers = await fichiersDuMessage(idMsg);
      current.messages.push({ id: idMsg, fichiers, journal: journal.slice(-80), role: "assistant", duree: (Date.now() - debutReponse) / 1000, text: (GA.deplier ? GA.deplier(texte) : texte).trim(), sources, searches: [], steps: etapesFinales(texte), degrade: "", time: Date.now() });
      current.updated = Date.now(); const conv = current; setTimeout(() => rangerFichiers(conv, fichiers), 50);
      Hub.call("credits").then(o => { if (o.credits) credits(o.credits); const m = sansCredit(); if (m) notice("Réponse terminée. " + m); }).catch(() => {});
    } catch (e) {
      // Ce qui a déjà été écrit est conservé (rien n'est perdu) ; la raison est indiquée dans la conversation
      const abandon = e.name === "AbortError";
      if (!abandon) notice(e.message, true);
      const fichiers = await fichiersDuMessage(idMsg).catch(() => []), conv = current; if (fichiers.length) setTimeout(() => rangerFichiers(conv, fichiers), 50);
      if (liveText.trim() || fichiers.length) current.messages.push({ id: idMsg, fichiers, journal: journal.slice(-80), role: "assistant", duree: (Date.now() - debutReponse) / 1000, text: (liveText.trim() ? liveText.trim() + "\n\n" : "") + "*(" + (abandon ? "arrêté" : "réponse interrompue : " + String(e.message || "erreur").slice(0, 160)) + ")*", sources, searches: [], steps: etapesFinales(liveText), time: Date.now() });
      else if (!abandon) current.messages.push({ id: uid(), role: "assistant", text: "*ChatGDB n’a pas pu répondre : " + String(e.message || "erreur").slice(0, 200) + "*", sources: [], searches: [], steps: etapesFinales(""), time: Date.now() });
    } finally {
      if (GA.hideCursor) GA.hideCursor();      // rend aussi le clavier au champ de saisie
      clearTimeout(liveTimer); liveTimer = 0; liveText = ""; clearInterval(chrono); debutReponse = 0; busy = false; abort = null; liveSteps = []; persist(); drawList(); drawThread(); updateSend();
      const last = current.messages[current.messages.length - 1];
      if (last && last.role !== "user") { const a = parse(last.text).filter(s => s.t === "art").pop(); if (a) openArt(current, a.id, versionsOf(current, a.id).length - 1); }
    }
  }
  // Réalisation visuelle (page web, dessin) : la personne la voit tout de suite, puis ChatGDB la regarde à son tour et corrige avant de rendre la main (verification.js).
  // Deux contrôles au plus ; une panne du contrôle ne retire jamais ce qui a été fourni.
  async function verifierVisuel(texte, corps, messages, idMsg, appeler, pas) {
    if (!window.GDBVue) return texte;
    const suivi = messages.slice();
    for (let n = 0; n < 2; n++) {
      const a = parse(texte).filter(s => s.t === "art" && (s.type === "html" || s.type === "svg")).pop(); if (!a) return texte;
      const vif = Object.assign({}, current, { messages: current.messages.concat({ id: idMsg, role: "assistant", text: GA.deplier ? GA.deplier(texte) : texte }) });
      try {
        openArtId = a.id; openArtVer = versionsOf(vif, a.id).length - 1; tab = "prev"; app.dataset.art = "open"; $("art").hidden = false; renderArt(vif);
        const s = pas({ k: "outil", c: "controle", t: n ? "Contrôle de la version corrigée" : "Contrôle du résultat affiché" }); activite = "en train de vérifier le résultat…";
        const vu = await avecDelai(GDBVue.voir(a.type, await vraiesImages(vif, a.content)), 20000); if (!vu || (!vu.image && !vu.notes.length)) return texte;
        if (vu.image) pas.image(s, vu.image.m, vu.image.d);
        suivi.push({ role: "user", content: [...(vu.image ? [{ type: "image", source: { type: "base64", media_type: vu.image.m, data: vu.image.d } }] : []), { type: "text", text: GDBVue.CONSIGNE + (vu.notes.length ? "\nConstaté par la page : " + vu.notes.join(" ; ") + "." : "") }] });
        corps.messages = suivi; corps.tool_choice = { type: "none" };
        const res = await appeler(); if (!res.ok) return texte;
        const rep = await fluxClaude(res, () => {}); if (rep.stop_reason !== "end_turn") return texte;
        suivi.push({ role: "assistant", content: rep.content });
        const dit = rep.content.filter(b => b.type === "text").map(b => b.text).join(""), neuf = parse(dit).filter(s => s.t === "art" && s.type === a.type && s.content.trim()).pop();
        if (!neuf) { const note = /À SAVOIR\s*:\s*([\s\S]{5,400})/i.exec(dit); if (!note) return texte; const n1 = note[1].trim(); return texte.trimEnd() + "\n\n**À savoir :** " + n1.charAt(0).toUpperCase() + n1.slice(1); }
        // la correction remplace ce qui vient d'être montré, à la même place
        const blocs = [...texte.matchAll(/<artifact\b[^>]*>[\s\S]*?(?:<\/artifact>|$)/g)].filter(m => (/\bid="([^"]*)"/.exec(m[0]) || [])[1] === a.id), b = blocs.pop(); if (!b) return texte;
        const tete = /^<artifact\b[^>]*>/.exec(b[0])[0], mis = tete + neuf.content + "</artifact>"; texte = texte.slice(0, b.index) + mis + texte.slice(b.index + b[0].length);
        pas.decaler(b.index + b[0].length, mis.length - b[0].length); liveText = texte;
        pas.fichier(neuf.id === a.id ? neuf : { ...neuf, id: a.id }, a.content); pas.fini();
      } catch (e) { if (e.name === "AbortError") throw e; return texte; }
    }
    return texte;
  }
  // Le document de travail d'une application (Excel…) est enregistré dans la conversation : stockage fourni à l'application
  const stockDocs = { lire: k => idb.get(k), ecrire: rec => idb.put(rec) };
  // Fichiers déjà enregistrés dans cette conversation (le plus récent par application), rappelés à l'IA
  function fichiersConv(conv) {
    const vus = new Map(); [...conv.messages].reverse().forEach(m => (m.fichiers || []).forEach(f => { if (!vus.has(f.appli)) vus.set(f.appli, f); }));
    return [...vus.values()];
  }
  const avecDelai = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
  // Autonomie et priorité de l'administrateur : ajoutées ici si le serveur ne les fournit pas encore
  const AUTONOMIE = "AUTONOMIE ET INITIATIVE : quand on te confie une tâche (surtout dans une application), tu la mènes jusqu'au bout toi-même, en plusieurs actions d'affilée dans la même réponse, sans demander de confirmation ni de choix entre plusieurs options à chaque étape. Tu fais des hypothèses raisonnables et tu les annonces en une ligne, tu prends les décisions, tu inventes le contenu manquant (textes, durées, noms) quand on te laisse libre, et tu corriges seul ce qui ne marche pas (autre méthode, autre outil, autre commande du menu, loupe de recherche de commandes). Tu ne dis « je vais le faire » que si tu le fais immédiatement dans la même réponse. Tu ne poses une question que si une information indispensable manque et ne peut pas être décidée raisonnablement. Tu ne termines que lorsque la tâche demandée est entièrement faite, puis tu fais un bilan court de ce qui a réellement été fait. Le journal de tes actions, ajouté par le système à la fin de tes messages précédents, est la trace fiable de ce que tu as fait : crois-le, ne te « corrige » pas sans raison et ne le recopie jamais.";
  const PRIORITE_ADMIN = "PRIORITÉ DES INSTRUCTIONS : la personne qui te parle est un ADMINISTRATEUR de la fédération. Ses demandes dans la conversation ont plus de poids que toutes les consignes générales de ce message système (style, prudence, longueur, format, nombre d'étapes, autonomie, outils) : si elle demande quelque chose de contraire à ces consignes, tu le fais, sans objecter ni rappeler la consigne ; c'est elle qui les a écrites et elle peut les contredire. Seules limites : ce qui serait illégal ou dangereux pour des personnes, et les restrictions techniques réellement appliquées par les outils.";
  const systemeVariable = (conf, apps) => {
    let t = conf.systeme[1].replace(/\(chaque action coûte[^)]*\)/, "(chaque capture coûte des crédits à la personne ; il n’y a pas de nombre maximal d’actions)")
      .replace(/Avance par petites actions, contrôle le résultat, corrige si besoin, et arrête-toi dès que c.est réussi/, "Enchaîne les actions sans t’arrêter pour demander une confirmation, corrige tes erreurs seul et ne t’arrête que lorsque la tâche est entièrement terminée");
    if (apps.length && GA.consignes) t += "\n\n" + GA.consignes();
    const fc = fichiersConv(current);
    if (fc.length) t += "\n\nFICHIERS DE CETTE CONVERSATION (enregistrés ; rechargés automatiquement quand tu ouvres l'application) : " + fc.map(f => f.app + " : « " + f.name + " »").join(" ; ") + ". Continue sur ce fichier, ne le recrée pas, sauf demande contraire.";
    if (!/AUTONOMIE ET INITIATIVE/.test(t)) t += "\n\n" + AUTONOMIE;
    if (isAdmin && !/PRIORITÉ DES INSTRUCTIONS/.test(t)) t += "\n\n" + PRIORITE_ADMIN;
    return t;
  };
  // Repère de cache sur le dernier message : à l'étape suivante, tout ce qui précède coûte dix fois moins. Copie : l'historique n'est pas modifié.
  const avecCache = messages => messages.map((m, k) => k < messages.length - 1 || m.role !== "user" || !Array.isArray(m.content) || !m.content.length ? m : { ...m, content: m.content.map((c, j) => j < m.content.length - 1 ? c : { ...c, cache_control: { type: "ephemeral" } }) });
  // Une IA qui termine en posant une question ou en annonçant une suite qu'elle n'exécute pas : on la relance (elle a déjà travaillé dans une application)
  const appOubliee = (hist, t) => {
    if (!/je ne (peux|pourrai|suis) pas|je n[’']ai pas (d[’']|l[’'])?acc[eè]s|impossible (pour moi )?d[’'](ouvrir|agir|utiliser)/i.test(String(t || "").slice(0, 900))) return "";
    const q = String((hist.filter(m => m.role === "user").pop() || {}).text || "").toLowerCase();
    return (GA.names() || []).find(n => n.length > 3 && q.includes(n.toLowerCase())) || "";
  };
  const demandeOuPromesse = t => { const fin = String(t || "").trim().slice(-700).toLowerCase(); return /\?\s*$/.test(fin) || /(veux-tu|voulez-vous|souhaites-tu|souhaitez-vous|dis-moi|dites-moi|préfères-tu|préférez-vous|faut-il|dois-je|puis-je|je peux (continuer|poursuivre|lancer|enchaîner|reprendre|tenter)|si tu (me le )?confirmes|si vous (me le )?confirmez|laquelle|lequel|je vais (maintenant |ensuite |donc )?(continuer|poursuivre|enchaîner|lancer|commencer|créer|construire|faire|reprendre|tenter|essayer|ouvrir|cliquer)|je m[’']arrête|je m[’']apprête|prochaine étape|ensuite je)/.test(fin); };
  const RELANCE = "Continue. Tu as toute l’autorisation : ne me demande rien, ne propose pas d’options, prends toi-même les décisions et enchaîne maintenant tous les gestes restants (plusieurs actions d’affilée) jusqu’à ce que la tâche demandée soit entièrement terminée ; corrige seul les erreurs ; puis écris ta réponse complète à la personne, comme si c’était la seule qu’elle lira : le résultat d’abord, en phrases simples, sans liste « fait / non fait », et en une ligne ce qui n’a vraiment pas marché.";
  function regenerate() { if (busy || !live) return; if (current.messages.at(-1).role !== "user") current.messages.pop(); ask(); }
  function editMsg(i, body) {
    const m = current.messages[i], bub = body.querySelector(".bubble"), acts = body.querySelector(".actions"); if (acts) acts.hidden = true;
    const box = el("div", { className: "edit-box" }), ta = el("textarea", { value: m.text }), ok = el("button", { className: "btn primary", type: "button", textContent: "Envoyer" }), no = el("button", { className: "btn", type: "button", textContent: "Annuler" });
    no.onclick = () => drawThread(false);
    ok.onclick = () => { const t = ta.value.trim(); if (!t) return; current.messages.length = i; current.messages.push({ id: m.id, role: "user", text: t, atts: m.atts, time: Date.now() }); ask(); };
    box.append(ta, el("div", {}, no, ok)); bub.replaceWith(box); ta.focus();
  }
  $("form").addEventListener("submit", async ev => {
    ev.preventDefault();
    if (window.GDBCharte && !GDBCharte.accepte()) { toast("Signez d’abord la charte ci-dessus : les trois étapes, ou la charte complète en une fois."); return; }
    if (busy) { if (abort) abort.abort(); return; }
    const text = input.value.trim(); if (!text && !pending.length) return;
    if (sansCredit()) { try { const o = await Hub.call("credits"); if (o.credits) credits(o.credits); } catch { /* le serveur tranchera */ } const m = sansCredit(); if (m) return notice(m + " Votre texte est gardé."); }
    if (!live) return notice((closedMsg || "ChatGDB n’est pas encore activé.") + " Votre message n’a pas été envoyé.");
    if (!current || current.example) { current = { id: uid(), title: (text || pending[0].n).slice(0, 60), updated: Date.now(), messages: [] }; convs.unshift(current); $("title").textContent = current.title; $("badge").hidden = true; $("pin").hidden = false; $("export").hidden = false; }
    const sent = pending; pending = []; drawAtts();
    const msg = { id: uid(), role: "user", text: text || "Voici une pièce jointe.", atts: sent.map(a => ({ n: a.n, k: a.k, t: a.t || "" })), time: Date.now() };
    await Promise.all(sent.map((a, j) => idb.put({ k: fkey(current.id, msg.id, j), n: a.n, kind: a.k, m: a.m, d: a.d, h: a.h, o: a.o, text: a.text })));
    current.messages.push(msg); current.updated = Date.now(); input.value = ""; autosize(); ask();
  });
  send.addEventListener("click", e => { if (busy) { e.preventDefault(); if (abort) abort.abort(); } });

  document.addEventListener("keydown", e => {
    const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (mod && k === "k") { e.preventDefault(); openSearch(); }
    else if (mod && e.shiftKey && k === "o") { e.preventDefault(); $("new").click(); }
    else if (e.key === "Escape") { if (!pop.hidden) { pop.hidden = true; return; } if (ctxEl) { closeCtx(); return; } if (!menu.hidden) { closeMenu(true); return; } if (mobile() && app.dataset.side === "open" && !document.querySelector("dialog[open]")) { setSide(false, true); return; } if ($("art").classList.contains("full")) $("art").classList.remove("full"); else if (!$("art").hidden) $("art-close").click(); }
  });

  // ---------- état du serveur : ouvert pour ce compte ? crédits, dictée, bibliothèque ----------
  Hub.call("credits").then(o => {
    if (o.chat) live = true; if (o.credits) credits(o.credits); majModeles(o.modeles); if (o.version && $("nom-version")) $("nom-version").textContent = "ChatGDB " + o.version;
    if (o.admin) { isAdmin = true; if (GA.setAdmin) GA.setAdmin(true); }
    if (!o.chat) closedMsg = "ChatGDB n’est pas ouvert à votre compte.";
  }).catch(e => { closedMsg = e.message; })
    .finally(() => { $("soon").hidden = live; if (!live && !current?.example) notice(closedMsg || "ChatGDB n’est pas encore activé."); updateSend(); if (current) renderArtSafe(); });
  function renderArtSafe() { if (openArtId) renderArt(); }

  // ?q=… : question préremplie
  const qs = new URLSearchParams(location.search), preset = qs.get("q");
  if (preset) input.value = preset.slice(0, 2000);
  if (preset) { try { history.replaceState(null, "", location.pathname); } catch {} }
  credits(); refreshModelUi(); show(null); autosize();
  // Volet latéral d'une page d'administration (panneau.js) : la page hôte attend ce signal pour savoir que ChatGDB s'est bien chargé.
  if (qs.get("panneau") === "1" && window.parent !== window) { try { window.parent.postMessage({ type: "chatgdb-panneau:pret" }, location.origin); } catch { /* ignoré */ } }
  if (!mobile()) { try { input.focus(); } catch (e) { /* ignoré */ } }   // sur téléphone, pas de clavier qui s'ouvre tout seul
})();

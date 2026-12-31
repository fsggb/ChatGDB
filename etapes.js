/* Le fil des étapes de ChatGDB (demande du responsable, 31/12/2026) : chaque étape est montrée À SA PLACE, entre deux passages de texte, au fur et à mesure,
   et non dans une liste en tête de réponse. Les étapes qui se suivent forment une ligne repliable (« Cherché 3 fois sur le web, lu 2 fiches »), toujours repliée d'elle-même,, avec
   de petites vignettes quand ChatGDB a regardé une image. Pendant le travail : une constellation connue, dont les étoiles s'allument tour à tour.
   Une étape : { k: "web" | "outil" | "pensee", c: catégorie, t: texte, at: position dans la réponse, d: durée (ms), l: liens, f: fichier, p et m: lignes ajoutées et retirées, x: détail, v: vignettes }.
   Les anciennes conversations (étapes sans « at ») gardent un seul groupe, au début. Emploi : chatgdb.js. */
(() => {
  "use strict";
  // Résumé d'une ligne, comme Claude : « Cherché 2 fois sur le web, lu 3 fiches, créé 1 fichier »
  const fois = (n, t, suite = "") => t + (n > 1 ? " " + n + " fois" : "") + suite, nb = (v, n, un, des) => v + " " + n + " " + (n > 1 ? des : un);
  const CATS = {
    web: ["globe", n => fois(n, "cherché", " sur le web")], page: ["globe", n => nb("lu", n, "page web", "pages web")], base: ["library", n => fois(n, "cherché", " dans les fiches")],
    fiche: ["library", n => nb("lu", n, "fiche", "fiches")], doc: ["file", n => nb("consulté", n, "document", "documents")], calcul: ["code", n => nb("exécuté", n, "calcul", "calculs")],
    image: ["image", n => nb("regardé", n, "image", "images")], appli: ["steps", n => nb("fait", n, "action dans l’application", "actions dans l’application")],
    cree: ["file", n => nb("créé", n, "fichier", "fichiers")], modif: ["pencil", n => nb("modifié", n, "fichier", "fichiers")],
    controle: ["image", n => fois(n, "contrôlé le résultat")], autre: ["steps", n => nb("fait", n, "autre action", "autres actions")], info: ["steps", () => ""]
  };
  const cat = s => CATS[s.c] ? s.c : "autre";
  // Les constellations les plus connues, visibles de France : [étoiles x, y, éclat 1 à 3], traits entre étoiles. Une seule par réponse, choisie d'après son identifiant.
  const CIEL = [
    ["Grande Ourse", [[3, 6, 2], [10.5, 4, 2], [16, 7, 3], [22, 9.5, 1], [23.5, 16, 2], [33.5, 17, 2], [35.5, 8, 3]], "0-1-2-3-4-5-6-3"],
    ["Petite Ourse", [[3.5, 4, 3], [10, 3, 1], [16, 5.5, 1], [22, 9.5, 1], [31, 7, 3], [34, 14.5, 2], [25, 17, 1]], "0-1-2-3-4-5-6-3"],
    ["Cassiopée", [[4, 6, 2], [12, 16.5, 2], [20, 9.5, 3], [28.5, 18, 3], [36, 5.5, 2]], "0-1-2-3-4"],
    ["Orion", [[12, 3, 3], [26, 4, 2], [16.5, 12, 2], [19.5, 11, 2], [22.5, 10, 2], [14, 20, 1], [28, 19, 3]], "0-1-4-3-2-0 2-5-6-4"],
    ["Cygne", [[4, 5.5, 3], [14, 9, 2], [25, 13.5, 1], [36, 18, 2], [19.5, 2.5, 1], [10, 17, 2]], "0-1-2-3 4-1-5"],
    ["Lion", [[9, 18, 3], [8.5, 12, 1], [12.5, 8, 2], [11.5, 3.5, 1], [5.5, 3, 1], [28, 8.5, 2], [36.5, 14, 3], [27.5, 15, 1]], "0-1-2-3-4 2-5-6-7-0"]
  ];
  // Étincelle fine à quatre branches, creusée vers le centre (la verticale un peu plus longue)
  const etoile = (x, y, r) => { const l = r * .78, c = r * .09, f = v => v.toFixed(2); return `M${f(x)} ${f(y - r)}Q${f(x + c)} ${f(y - c)} ${f(x + l)} ${f(y)}Q${f(x + c)} ${f(y + c)} ${f(x)} ${f(y + r)}Q${f(x - c)} ${f(y + c)} ${f(x - l)} ${f(y)}Q${f(x - c)} ${f(y - c)} ${f(x)} ${f(y - r)}z`; };
  const choisie = cle => CIEL[[...String(cle || "")].reduce((t, c) => (t * 31 + c.charCodeAt(0)) >>> 0, 7) % CIEL.length], nomDe = cle => choisie(cle)[0];
  const constellation = cle => {
    const [nom, E, traits] = choisie(cle);
    return '<svg class="ciel" viewBox="0 0 40 23" role="img" aria-label="' + nom + '"><title>' + nom + '</title><path class="traits" d="' + traits.split(" ").map(l => "M" + l.split("-").map(k => E[k][0] + " " + E[k][1]).join("L")).join("") + '"/>'
      + E.map(([x, y, m], i) => `<path class="e" d="${etoile(x, y, 2.1 + m * .55)}" style="animation-delay:${(i * 2.4 / E.length).toFixed(2)}s"/>`).join("") + "</svg>";
  };
  const temps = ms => { const s = Math.round(ms / 1000); return s < 1 ? "" : s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60 ? s % 60 + " s" : ""); };
  function resume(g) {
    const n = new Map(); g.forEach((s, i) => { const c = cat(s); if (c !== "info") (n.get(c) || n.set(c, new Set()).get(c)).add(s.f || i); });   // un même fichier modifié deux fois compte une fois
    if (!n.size) return g[g.length - 1].t;
    const t = [...n].map(([c, x]) => CATS[c][1](x.size)).join(", "); return t.charAt(0).toUpperCase() + t.slice(1);
  }
  const ecart = (el, g) => { const p = g.reduce((t, s) => t + (s.p || 0), 0), m = g.reduce((t, s) => t + (s.m || 0), 0); return p || m ? el("span", { className: "ecart", title: "Lignes ajoutées et retirées" }, el("i", { textContent: "+" + p }), el("em", { textContent: "−" + m })) : ""; };
  // Lignes ajoutées et retirées entre deux versions
  function lignes(avant, apres) { const n = new Map(); let p = 0, m = 0; String(avant || "").split("\n").forEach(l => { if (l.trim()) n.set(l, (n.get(l) || 0) + 1); }); String(apres || "").split("\n").forEach(l => { if (!l.trim()) return; const k = n.get(l); if (k) n.set(l, k - 1); else p++; }); n.forEach(k => { m += k; }); return { p, m }; }
  // Une étape ne coupe jamais un artefact, un bloc de code ni un paragraphe : elle passe juste après
  function places(texte, steps) {
    const blocs = [...texte.matchAll(/<artifact\b[^>]*>[\s\S]*?(?:<\/artifact>|$)|```[\s\S]*?(?:```|$)/g)].map(m => [m.index, m.index + m[0].length]); let min = 0;
    return steps.map(s => {
      let p = Math.max(min, Math.min(s.at == null ? 0 : s.at, texte.length));
      const b = blocs.find(([a, z]) => p > a && p < z); if (b) p = b[1];
      else if (p > 0 && p < texte.length && !/\n\s*$/.test(texte.slice(0, p)) && !/^\s*\n/.test(texte.slice(p))) { const f = texte.indexOf("\n\n", p); p = f < 0 ? texte.length : f; }
      return min = p;
    });
  }
  // Suite de morceaux à afficher : { texte } | { dit } (phrase d'annonce) | { groupe, i } (étapes voisines)
  function fil(texte, steps) {
    texte = texte || ""; steps = steps || []; const out = [], pos = places(texte, steps); let ici = 0, g = null;
    const ancien = steps.some(s => s.at == null);
    steps.forEach((s, i) => {
      if (pos[i] > ici) { const v = texte.slice(ici, pos[i]); ici = pos[i]; if (v.trim()) { out.push({ texte: v }); g = null; } }
      if (s.k === "pensee" && !ancien) { out.push({ dit: s.t }); g = null; return; }
      if (!g) out.push(g = { groupe: [], i }); g.groupe.push(s);
    });
    if (ici < texte.length) out.push({ texte: texte.slice(ici) });
    return out;
  }
  // Petite image gardée avec la conversation (360 px au plus)
  const vignette = src => new Promise(ok => { const i = new Image(); i.onerror = () => ok(""); i.onload = () => { try { const r = Math.min(1, 360 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, i.naturalWidth * r | 0); c.height = Math.max(1, i.naturalHeight * r | 0); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", .72)); } catch { ok(""); } }; i.src = src; });

  const ouverts = new Map(), vues = new Map();   // lignes dépliées par la personne ; vignettes déjà lues
  // o : { el, ic, cle, courant (groupe en cours), lire(cle) → Promise<{ u }> }
  function groupe(g, o) {
    const { el, ic } = o, cle = o.cle, d = el("details", { className: "pas" });   // toujours repliée, sauf si la personne l'ouvre
    if (ouverts.get(cle)) d.setAttribute("open", "");
    const image = (k, cl) => { const i = el("img", { className: "vig " + cl, alt: "Image regardée par ChatGDB" }); if (vues.has(k)) i.src = vues.get(k); else { i.hidden = true; o.lire(k).then(r => { if (r && r.u) { vues.set(k, r.u); i.src = r.u; i.hidden = false; } }); } return i; };
    const der = g[g.length - 1], ms = g.reduce((t, s) => t + (s.d || 0), 0), vs = g.flatMap(s => s.v || []);
    const sm = el("summary", {}, el("span", { className: "ico", innerHTML: ic(CATS[cat(g[0])][0]) }), el("span", { className: "quoi", textContent: resume(g) }), ecart(el, g));
    if (!o.courant && temps(ms)) sm.append(el("span", { className: "tps", textContent: temps(ms) }));
    sm.insertAdjacentHTML("beforeend", ic("chevd", "chev sm"));
    if (vs.length) sm.append(el("span", { className: "vigs" }, ...vs.slice(-3).map(k => image(k, "mini"))));
    sm.addEventListener("click", e => { if (!e.target.closest("img.vig")) ouverts.set(cle, !d.open); else e.preventDefault(); });
    const ol = el("ol");
    g.forEach(s => {
      const li = el("li", { className: o.courant && s === der && s.d == null ? "encours" : "" }, el("span", { className: "ico", innerHTML: ic(CATS[cat(s)][0]) }), el("span", { className: "quoi", textContent: s.t }), ecart(el, [s]));
      if (temps(s.d || 0)) li.append(el("span", { className: "tps", textContent: temps(s.d) }));
      if (s.l && s.l.length) li.append(el("div", { className: "liens" }, ...s.l.map(x => el("a", { href: x.u, target: "_blank", rel: "noopener noreferrer", textContent: x.t }))));
      if (s.x) li.append(el("pre", { textContent: s.x }));
      (s.v || []).forEach(k => li.append(image(k, "grande")));
      ol.append(li);
    });
    d.append(sm, ol); return d;
  }
  // Pendant la réponse : seuls les morceaux changés sont remplacés (une ligne dépliée le reste, un clic n'est jamais perdu, l'animation ne saute pas)
  function fusionner(vieux, neuf) {
    const etat = vieux.querySelector(":scope > .encours-ligne"), etatN = neuf.querySelector(":scope > .encours-ligne"); if (!etat || !etatN) { vieux.replaceWith(neuf); return; }
    const t = etat.querySelector(".quoi"), n = etatN.querySelector(".quoi").textContent; if (t.textContent !== n) t.textContent = n;
    const tp = etat.querySelector(".tps"), np = etatN.querySelector(".tps").textContent; if (tp.textContent !== np) tp.textContent = np;
    etatN.remove(); const a = [...vieux.children].filter(x => x !== etat), b = [...neuf.children];
    b.forEach((x, i) => { if (!a[i]) etat.before(x); else if (!a[i].isEqualNode(x)) a[i].replaceWith(x); });
    a.slice(b.length).forEach(x => x.remove());
  }
  // Ce que ChatGDB est en train de faire, dit simplement : « Orion · en recherche sur le web : photo de Mars… »
  const ENCOURS = { web: "en recherche sur le web", page: "en train de lire", base: "en recherche dans les fiches", fiche: "en train de lire une fiche", doc: "en train de lire", calcul: "en train de calculer", image: "en train de regarder une image", appli: "en train d’utiliser l’application", cree: "en train de créer", modif: "en train de modifier", controle: "en train de vérifier le résultat" };
  const encours = s => { const p = ENCOURS[cat(s)], t = String(s.t || "").replace(/…$/, ""); if (!p) return t.charAt(0).toLowerCase() + t.slice(1) + "…"; const q = /[:«]\s*(.+?)(?:\s*»)?$/.exec(t) || /^Lecture de (.+)$/.exec(t); return p + (q ? (/lire$|créer$|modifier$/.test(p) ? " « " + q[1] + " »" : " : " + q[1]) : "") + "…"; };
  const ligne = (el, texte, tps, cle) => el("div", { className: "encours-ligne", role: "status" }, el("span", { innerHTML: constellation(cle) }), el("span", { className: "nom", textContent: nomDe(cle) }), el("span", { className: "quoi", textContent: texte }), el("span", { className: "tps", ariaHidden: "true", textContent: tps }));
  window.GDBEtapes = { CIEL, encours, constellation, fil, lignes, groupe, fusionner, ligne, vignette, vues, temps };
})();

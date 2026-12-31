/* Le fil des étapes de ChatGDB (demande du responsable, 31/12/2026) : chaque étape est montrée À SA PLACE, entre deux passages de texte, au fur et à mesure,
   et non dans une liste en tête de réponse. Les étapes qui se suivent forment une ligne repliable (« 3 recherches web, 2 fiches lues · 12 s »), avec
   de petites vignettes quand ChatGDB a regardé une image. Pendant le travail : la Grande Ourse, dont les sept étoiles s'allument tour à tour.
   Une étape : { k: "web" | "outil" | "pensee", c: catégorie, t: texte, at: position dans la réponse, d: durée (ms), l: liens, x: détail, v: vignettes }.
   Les anciennes conversations (étapes sans « at ») gardent un seul groupe, au début. Emploi : chatgdb.js. */
(() => {
  "use strict";
  const CATS = {
    web: ["globe", "recherche web", "recherches web"], page: ["globe", "page lue", "pages lues"], base: ["library", "recherche dans les fiches", "recherches dans les fiches"],
    fiche: ["library", "fiche lue", "fiches lues"], doc: ["file", "document consulté", "documents consultés"], calcul: ["code", "calcul", "calculs"],
    image: ["image", "image regardée", "images regardées"], appli: ["steps", "action dans une application", "actions dans une application"],
    controle: ["image", "contrôle du résultat", "contrôles du résultat"], autre: ["steps", "étape", "étapes"], info: ["steps", "", ""]
  };
  const cat = s => CATS[s.c] ? s.c : "autre";
  // Les sept étoiles, du bout de la queue au chariot
  const OURSE = [[2.5, 5], [9.5, 3.5], [14.5, 6], [20, 8.5], [21.5, 14], [30, 15], [31.5, 7]];
  const ourse = () => '<svg class="ourse" viewBox="0 0 34 18" aria-hidden="true"><path d="M' + OURSE.map(p => p.join(" ")).join("L") + "L" + OURSE[3].join(" ") + '"/>' + OURSE.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.6" style="animation-delay:${(i * .22).toFixed(2)}s"/>`).join("") + "</svg>";
  const temps = ms => { const s = Math.round(ms / 1000); return s < 1 ? "" : s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60 ? s % 60 + " s" : ""); };
  function resume(g) {
    const utiles = g.filter(s => cat(s) !== "info"); if (utiles.length < 2) return (utiles[0] || g[0]).t;
    const n = new Map(); utiles.forEach(s => n.set(cat(s), (n.get(cat(s)) || 0) + 1));
    const t = [...n].map(([c, k]) => k + " " + CATS[c][k > 1 ? 2 : 1]).join(", "); return t;
  }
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
    const { el, ic } = o, cle = o.cle, d = el("details", { className: "pas" + (o.courant ? " vif" : "") }), veut = ouverts.get(cle);
    if (veut === undefined ? o.courant : veut) d.setAttribute("open", "");
    const image = (k, cl) => { const i = el("img", { className: "vig " + cl, alt: "Image regardée par ChatGDB" }); if (vues.has(k)) i.src = vues.get(k); else { i.hidden = true; o.lire(k).then(r => { if (r && r.u) { vues.set(k, r.u); i.src = r.u; i.hidden = false; } }); } return i; };
    const der = g[g.length - 1], ms = g.reduce((t, s) => t + (s.d || 0), 0), vs = g.flatMap(s => s.v || []);
    const sm = el("summary", {}, el("span", { className: "ico", innerHTML: ic(CATS[cat(o.courant ? der : g[0])][0]) }), el("span", { className: "quoi", textContent: o.courant ? der.t : resume(g) }));
    if (!o.courant && temps(ms)) sm.append(el("span", { className: "tps", textContent: temps(ms) }));
    sm.insertAdjacentHTML("beforeend", ic("chevd", "chev sm"));
    if (vs.length) sm.append(el("span", { className: "vigs" }, ...vs.slice(-3).map(k => image(k, "mini"))));
    sm.addEventListener("click", e => { if (!e.target.closest("img.vig")) ouverts.set(cle, !d.open); else e.preventDefault(); });
    const ol = el("ol");
    g.forEach(s => {
      const li = el("li", { className: o.courant && s === der && s.d == null ? "encours" : "" }, el("span", { className: "ico", innerHTML: ic(CATS[cat(s)][0]) }), el("span", { className: "quoi", textContent: s.t }));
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
  const ligne = (el, texte, tps) => el("div", { className: "encours-ligne", role: "status" }, el("span", { innerHTML: ourse() }), el("span", { className: "quoi", textContent: texte }), el("span", { className: "tps", ariaHidden: "true", textContent: tps }));
  window.GDBEtapes = { fil, groupe, fusionner, ligne, vignette, vues, temps };
})();

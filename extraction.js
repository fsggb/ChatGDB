// Extraction fidèle d'un document, faite par ChatGDB lui-même au moment où on le lui demande (rien n'est préparé d'avance) : documents de l'intranet, ou fichiers joints
// à la conversation (PDF, Word, PowerPoint, LibreOffice, images). Sert à refaire des topos : le texte exact de chaque page et les images d'origine (celles rangées dans le PDF, à leur
// taille réelle, sans recompression visible), ou une page / une partie de page redessinée finement quand le schéma n'est pas une image.
// Tout se passe dans le navigateur de la personne, avec ses droits : le document vient de l'intranet, l'image n'est envoyée à Claude qu'en petit, pour qu'il la reconnaisse.
// Une image extraite porte un repère stable « doc:… ». Il s'écrit dans une réponse, un artefact ou une commande d'application, et est remplacé par la vraie image à l'affichage,
// au téléchargement et à l'envoi. Le repère suffit à retrouver l'image sur un autre appareil : le document est relu.
(() => {
  "use strict";
  const REPERE = /doc:([a-z0-9]{7})-p(\d{1,4})-(i\d{1,3}|z\d{1,3}_\d{1,3}_\d{1,3}_\d{1,3})\b/g, VERSION = "4.10.38", MAX_IMAGES = 10, MAX_PAGES = 12;
  const OUTIL = {
    name: "extraire_document",
    description: "Ouvre un document et en extrait FIDÈLEMENT le contenu. Le document est soit dans l'intranet (« ref » donnée par chercher_documents), soit un fichier joint par la personne (« ref » de la forme joint:…, indiquée à côté du fichier : PDF, Word, PowerPoint, LibreOffice, image). Donne : le texte exact, page par page, et les images d'origine à leur taille réelle. À utiliser pour refaire un topo, une fiche, un diaporama ou un article à partir d'un document existant : reprends le texte et les images tels quels. Chaque image reçoit un repère « doc:… » à écrire tel quel : <img src=\"doc:…\"> dans une page html, <image href=\"doc:…\"> dans un svg, ![légende](doc:…) dans une réponse ou un document markdown, ou comme valeur « data » d'une commande d'image d'une application (insert.picture dans Word et PowerPoint). Ne recopie jamais l'image autrement et n'invente jamais un repère. quoi = « tout » (texte et images, par défaut), « texte », « images », « page » (la page entière en image) ou « zone » (une partie de page, pour un schéma dessiné qui n'est pas une image).",
    input_schema: { type: "object", properties: {
      ref: { type: "string", description: "Référence du document (chercher_documents, ou joint:… pour un fichier joint)." }, pages: { type: "string", description: "Pages voulues : « 3 », « 3-6 » ou « 2,5,8 » (" + MAX_PAGES + " au plus par appel ; une diapositive compte pour une page, un fichier Word pour une seule). Par défaut : les premières." },
      quoi: { type: "string", enum: ["tout", "texte", "images", "page", "zone"] },
      zone: { type: "array", items: { type: "number" }, description: "Pour « zone » : [gauche, haut, largeur, hauteur] en pourcentage de la page." }, a_partir: { type: "integer", description: "Pour la suite des images d'une page très illustrée : nombre d'images déjà vues." } }, required: ["ref"] }
  };
  let moteur = null; const ouverts = new Map();
  const base = () => new URL("/intranet/assets/pdfjs/", location.href).href;
  const charger = () => moteur || (moteur = import(base() + "pdf.min.mjs?v=" + VERSION).then(m => { m.GlobalWorkerOptions.workerSrc = base() + "pdf.worker.min.mjs?v=" + VERSION; return m; }).catch(e => { moteur = null; throw e; }));
  const empreinte = t => { let a = 0x811c9dc5, b = 5381; for (const c of String(t)) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 16777619) >>> 0; b = (Math.imul(b, 33) + n) >>> 0; } return (a.toString(36) + b.toString(36)).padStart(7, "0").slice(-7); };

  // Le document entier, ouvert une seule fois. Les droits sont ceux de la personne : le serveur refuse ce que sa rubrique ne lui montre pas.
  // → { titre, n, texte(p), images(p), zone(p, z), fermer() } ; images(p) = [{ note, donner() → { toile, adresse } }]
  function ouvrir(ref, garde) {
    const cle = ref.startsWith("joint:") ? garde.id + ref : ref; if (ouverts.has(cle)) return ouverts.get(cle);
    const p = ref.startsWith("joint:") ? joint(ref, garde) : intranet(ref);
    ouverts.set(cle, p); p.catch(() => ouverts.delete(cle));
    if (ouverts.size > 3) { const [k, vieux] = ouverts.entries().next().value; ouverts.delete(k); vieux.then(d => setTimeout(() => d.fermer(), 60000)).catch(() => {}); }   // mémoire : trois documents ouverts au plus
    return p;
  }
  async function intranet(ref) {
    const lu = String((await Hub.call("outil", { nom: "lire_document", input: { ref } })).resultat || ""), m = /Adresse à donner : (\S+)/.exec(lu); if (!m) throw new Error(lu.slice(0, 200) || "Document introuvable.");
    const q = new URL(m[1]).searchParams, u = q.get("u") || "", titre = (/^# (.*)$/m.exec(lu) || [])[1] || "Document"; if (!u) throw new Error("Ce document n'a pas de fichier (seulement une fiche dans la rubrique).");
    const adresse = u.startsWith("/fichier/") ? u : "/document/" + (await Hub.call("document", { rubrique: q.get("r"), adresse: u })).jeton + "?original=1";
    const r = await Hub.fichierIntranet(adresse); if (!r.ok) throw new Error(r.status === 415 ? "Ce type de fichier ne peut pas être extrait (seulement PDF, Word, PowerPoint, LibreOffice, documents et diaporamas Google)." : r.status === 403 ? "Document réservé aux chefs." : "Document indisponible (" + r.status + ").");
    return selonContenu(await r.arrayBuffer(), titre);
  }
  async function joint(ref, garde) {
    const f = await garde.joint(ref.slice(6)); if (!f) throw new Error("Ce fichier joint n'est plus sur cet appareil : demande à la personne de le joindre de nouveau.");
    if (f.image) return { titre: f.nom, n: 1, texte: async () => "", images: async () => [{ note: "image jointe", donner: () => depuisAdresse(f.image) }], zone: async (_, z) => { const { toile: t } = await depuisAdresse(f.image), c = toile(t.width * z[2] / 100, t.height * z[3] / 100); c.getContext("2d").drawImage(t, -t.width * z[0] / 100, -t.height * z[1] / 100); return c; }, fermer() {} };
    const b = atob(f.base64), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return selonContenu(o.buffer, f.nom);
  }
  const selonContenu = (octets, titre) => { const o = new Uint8Array(octets, 0, 4); return o[0] === 0x50 && o[1] === 0x4B ? bureautique(octets, titre) : pdf_(octets, titre); };
  async function pdf_(octets, titre) {
    const pdfjs = await charger(), pdf = await pdfjs.getDocument({ data: octets, isEvalSupported: false, useSystemFonts: true, isOffscreenCanvasSupported: false }).promise, page = n => pdf.getPage(n);
    return { titre, n: pdf.numPages, texte: async n => texteDe(await page(n)), zone: async (n, z) => dessinerZone(await page(n), z), fermer: () => pdf.destroy(),
      images: async n => { const p = await page(n); return (await imagesDe({ pdfjs }, p)).map(x => ({ note: "place [gauche, haut, largeur, hauteur] en % : " + x.zone.join(", "), donner: async () => { const t = await dessinerImage(p, x); return { toile: t, adresse: adresse(t) }; } })); } };
  }
  async function depuisAdresse(u) { const i = new Image(); await new Promise((ok, ko) => { i.onload = ok; i.onerror = () => ko(new Error("image illisible")); i.src = u; }); const t = toile(i.naturalWidth || 800, i.naturalHeight || 600); t.getContext("2d").drawImage(i, 0, 0, t.width, t.height); return { toile: t, adresse: u }; }

  // ---------- Word, PowerPoint, LibreOffice : des archives zip de fichiers XML ; les images y sont rangées telles quelles (octets d'origine) ----------
  async function archive(octets) {
    const v = new DataView(octets), o = new Uint8Array(octets), dec = new TextDecoder(); let f = o.length - 22; while (f >= 0 && v.getUint32(f, true) !== 0x06054b50) f--; if (f < 0) throw new Error("fichier abîmé");
    const entrees = new Map(); let p = v.getUint32(f + 16, true);
    for (let k = v.getUint16(f + 10, true); k > 0 && v.getUint32(p, true) === 0x02014b50; k--) { const ln = v.getUint16(p + 28, true); entrees.set(dec.decode(o.subarray(p + 46, p + 46 + ln)), { m: v.getUint16(p + 10, true), t: v.getUint32(p + 20, true), n: v.getUint32(p + 24, true), d: v.getUint32(p + 42, true) }); p += 46 + ln + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
    const lire = async nom => { const e = entrees.get(nom); if (!e || e.n > 6e7) return null; const d = e.d + 30 + v.getUint16(e.d + 26, true) + v.getUint16(e.d + 28, true), brut = o.subarray(d, d + e.t); return e.m === 0 ? brut : new Uint8Array(await new Response(new Blob([brut]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); };
    return { noms: [...entrees.keys()], lire, xml: async nom => { const b = await lire(nom); return b && new DOMParser().parseFromString(dec.decode(b), "application/xml"); } };
  }
  const MIMES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", svg: "image/svg+xml" };
  async function bureautique(octets, titre) {
    const z = await archive(octets), mot = z.noms.includes("word/document.xml"), odf = z.noms.includes("content.xml");
    const diapos = z.noms.filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]);
    if (!mot && !odf && !diapos.length) throw new Error("Seuls les fichiers Word, PowerPoint et LibreOffice peuvent être ouverts ainsi (pas les tableurs).");
    const parties = mot ? ["word/document.xml"] : odf ? ["content.xml"] : diapos, lus = new Map();
    const partie = n => { if (!lus.has(n)) lus.set(n, analyser(parties[n - 1])); return lus.get(n); };
    async function analyser(nom) {
      const x = await z.xml(nom), liens = {}, dossier = nom.replace(/[^/]*$/, ""), images = [], rel = await z.xml(dossier + "_rels/" + nom.slice(dossier.length) + ".rels"); if (!x) return { texte: "", images };
      if (rel) for (const r of rel.getElementsByTagName("Relationship")) if (r.getAttribute("TargetMode") !== "External") liens[r.getAttribute("Id")] = new URL(r.getAttribute("Target"), "http://x/" + dossier).pathname.slice(1);
      const image = c => { const e = (/\.(\w+)$/.exec(c || "") || [])[1]; if (!c || !MIMES[(e || "").toLowerCase()] || !z.noms.includes(c)) return ""; let i = images.indexOf(c); if (i < 0) i = images.push(c) - 1; return "[IMAGE " + (i + 1) + "]"; };
      const suite = n => { let t = ""; for (const e of n.childNodes) t += noeud(e); return t; };
      const noeud = e => {
        if (e.nodeType === 3) return odf ? e.nodeValue : ""; if (e.nodeType !== 1) return ""; const l = e.localName;
        if (l === "t" && !odf) return e.textContent; if (l === "tab") return "\t"; if (l === "br" || l === "line-break") return "\n"; if (l === "s" && odf) return " ";
        if (l === "blip") return image(liens[e.getAttribute("r:embed")]); if (l === "imagedata") return image(liens[e.getAttribute("r:id")]); if (l === "image" && odf) return image(e.getAttribute("xlink:href"));
        if (l === "Fallback" || l === "del" || l === "annotation" || l === "instrText") return "";
        if (l === "tr" || l === "table-row") return "| " + [...e.children].filter(c => /^(tc|table-cell)$/.test(c.localName)).map(c => suite(c).trim().replace(/\s*\n+\s*/g, " / ")).join(" | ") + " |\n";
        if (l === "p" || l === "h") { const s = e.getElementsByTagName("w:pStyle")[0], niveau = l === "h" ? +e.getAttribute("text:outline-level") || 1 : +((/^(?:Heading|Titre)\s*(\d)/i.exec(s ? s.getAttribute("w:val") : "") || [])[1] || 0), puce = e.getElementsByTagName("w:numPr").length ? "- " : ""; return (niveau ? "#".repeat(Math.min(6, niveau)) + " " : puce) + suite(e) + "\n"; }
        if (l === "page" && odf) return "\n--- DIAPOSITIVE ---\n" + suite(e); if (/^(automatic-styles|font-face-decls|scripts|sequence-decls)$/.test(l)) return "";
        return suite(e);
      };
      return { texte: noeud(x.documentElement).replace(/\n{3,}/g, "\n\n").trim(), images };
    }
    return { titre, n: parties.length, texte: async n => (await partie(n)).texte, zone: async () => { throw new Error("Ce format n'a pas de page dessinée : prends ses images avec quoi = « images »."); }, fermer() {},
      images: async n => (await partie(n)).images.map((c, i) => ({ note: "repère [IMAGE " + (i + 1) + "] dans le texte, fichier d'origine", donner: async () => { const b = await z.lire(c), m = MIMES[c.split(".").pop().toLowerCase()]; return depuisAdresse(await new Promise(ok => { const l = new FileReader(); l.onload = () => ok(l.result); l.readAsDataURL(new Blob([b], { type: m })); })); } })) };
  }
  async function texteDe(page) {
    const { items } = await page.getTextContent(); let t = "", y = null;
    for (const i of items) { if (i.str === undefined) continue; const h = i.height || 10, yi = i.transform[5]; if (i.str.trim()) { if (y !== null && y - yi > h * 1.9 && !t.endsWith("\n\n")) t = t.replace(/\n*$/, "\n\n"); y = yi; } t += i.str + (i.hasEOL ? "\n" : ""); }
    return t.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  const mult = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const toile = (l, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(l)), height: Math.max(1, Math.round(h)) });
  // Les images rangées dans la page, dans l'ordre du dessin. Les filets, puces et fonds minuscules sont laissés de côté.
  async function imagesDe({ pdfjs }, page) {
    const { OPS } = pdfjs, ops = await page.getOperatorList(), vue = page.getViewport({ scale: 1 }), pile = [], liste = [], deja = new Set(); let m = vue.transform;
    ops.fnArray.forEach((f, i) => {
      const a = ops.argsArray[i];
      if (f === OPS.save) pile.push(m); else if (f === OPS.restore) m = pile.pop() || vue.transform; else if (f === OPS.transform) m = mult(m, a);
      else if (f === OPS.paintFormXObjectBegin) { pile.push(m); if (a && a[0]) m = mult(m, a[0]); } else if (f === OPS.paintFormXObjectEnd) m = pile.pop() || vue.transform;
      else if (f === OPS.paintImageXObject || f === OPS.paintInlineImageXObject) {
        const objet = a[0], l = typeof objet === "string" ? a[1] : objet.width, h = typeof objet === "string" ? a[2] : objet.height;
        if (l < 40 || h < 40 || (typeof objet === "string" && deja.has(objet))) return; deja.add(objet);
        const xs = [m[4], m[4] + m[0], m[4] + m[2], m[4] + m[0] + m[2]], ys = [m[5], m[5] + m[1], m[5] + m[3], m[5] + m[1] + m[3]], pc = (v, t) => Math.round(Math.max(0, Math.min(1, v / t)) * 100);
        const g = pc(Math.min(...xs), vue.width), t = pc(Math.min(...ys), vue.height);
        liste.push({ objet, l, h, m, zone: [g, t, pc(Math.max(...xs), vue.width) - g, pc(Math.max(...ys), vue.height) - t] });
      }
    });
    return liste;
  }
  async function dessinerImage(page, x) {
    const o = typeof x.objet === "string" ? await new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error("image illisible")), 15000); (x.objet.startsWith("g_") ? page.commonObjs : page.objs).get(x.objet, v => { clearTimeout(t); ok(v); }); }) : x.objet;
    if (!o) throw new Error("image illisible");
    let source = o.bitmap;
    if (!source) {
      const { width: l, height: h, data: d, kind } = o, s = toile(l, h), g = s.getContext("2d"), im = g.createImageData(l, h), p = im.data;
      if (kind === 3) p.set(d.subarray(0, p.length)); else if (kind === 2) for (let i = 0, j = 0; j < p.length; i += 3, j += 4) { p[j] = d[i]; p[j + 1] = d[i + 1]; p[j + 2] = d[i + 2]; p[j + 3] = 255; }
      else { const rang = (l + 7) >> 3; for (let y = 0, j = 0; y < h; y++) for (let k = 0; k < l; k++, j += 4) { p[j] = p[j + 1] = p[j + 2] = (d[y * rang + (k >> 3)] >> (7 - (k & 7))) & 1 ? 255 : 0; p[j + 3] = 255; } }
      g.putImageData(im, 0, 0); source = s;
    }
    // Sens de lecture : une image rangée tournée ou en miroir dans le fichier est remise comme on la voit sur la page.
    const l = source.width, h = source.height, [a, b, c, d] = x.m, couche = Math.abs(b) > Math.abs(a), u = couche ? [0, Math.sign(b)] : [Math.sign(a) || 1, 0], v = couche ? [-Math.sign(c), 0] : [0, -Math.sign(d) || 1];
    if (!couche && u[0] === 1 && v[1] === 1 && source.getContext) return source;
    const r = toile(couche ? h : l, couche ? l : h); r.getContext("2d").setTransform(u[0], u[1], v[0], v[1], u[0] < 0 || v[0] < 0 ? r.width : 0, u[1] < 0 || v[1] < 0 ? r.height : 0); r.getContext("2d").drawImage(source, 0, 0); return r;
  }
  async function dessinerZone(page, [g, t, l, h]) {   // 300 points par pouce, 3 000 points de côté au plus
    const v1 = page.getViewport({ scale: 1 }), L = v1.width * l / 100, H = v1.height * h / 100, scale = Math.min(300 / 72, 3000 / Math.max(L, H)), vue = page.getViewport({ scale, offsetX: -v1.width * g / 100 * scale, offsetY: -v1.height * t / 100 * scale });
    const c = toile(L * scale, H * scale), x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); await page.render({ canvasContext: x, viewport: vue }).promise; return c;
  }
  const transparente = c => { const e = toile(Math.min(64, c.width), Math.min(64, c.height)), x = e.getContext("2d"); x.drawImage(c, 0, 0, e.width, e.height); const d = x.getImageData(0, 0, e.width, e.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; };
  // Sans perte (PNG) tant que le poids reste raisonnable, sinon JPEG de très haute qualité.
  const adresse = c => { if (transparente(c) || c.width * c.height < 2.5e6) { const p = c.toDataURL("image/png"); if (p.length < 4e6 || transparente(c)) return p; } return c.toDataURL("image/jpeg", 0.95); };
  const apercu = c => { const k = Math.min(1, 800 / Math.max(c.width, c.height)), r = toile(c.width * k, c.height * k), x = r.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, r.width, r.height); x.drawImage(c, 0, 0, r.width, r.height); return r.toDataURL("image/jpeg", 0.8).split(",")[1]; };

  const choisir = (demande, total) => { const s = new Set(); for (const x of String(demande || "1-" + MAX_PAGES).split(/[,;]/)) { const m = /(\d+)\s*(?:-|à)\s*(\d+)|(\d+)/.exec(x); if (!m) continue; const a = +(m[1] || m[3]), b = +(m[2] || m[3]); for (let n = a; n <= Math.min(b, total) && s.size < MAX_PAGES; n++) if (n >= 1) s.add(n); } return [...s].sort((a, b) => a - b); };
  // garde = { id, put(repere, adresse), get(repere), refs, joint(ref) } : refs (rangé dans la conversation) dit de quel document vient chaque repère ; joint donne un fichier joint.
  async function executer(e, garde) {
    try {
      const ref = String(e.ref || ""), quoi = e.quoi || "tout", doc = await ouvrir(ref, garde), pages = choisir(e.pages, doc.n), code = empreinte(ref);
      if (!pages.length) return "Page inexistante : ce document a " + doc.n + " page(s).";
      const blocs = [{ type: "text", text: doc.titre + " : " + doc.n + " page(s). Pages extraites : " + pages.join(", ") + "." }], reste = []; let images = 0;
      const montrer = async (repere, { toile: c, adresse: a }, note) => { garde.refs[code] = ref; await garde.put(repere, a || adresse(c)); images++; blocs.push({ type: "text", text: "Image " + repere + " (" + c.width + " × " + c.height + " points, " + note + ") :" }, { type: "image", source: { type: "base64", media_type: "image/jpeg", data: apercu(c) } }); };
      for (const n of pages) {
        if (quoi === "tout" || quoi === "texte") { const t = await doc.texte(n); blocs.push({ type: "text", text: "--- PAGE " + n + " ---\n" + (t || "(aucun texte : page scannée ou dessinée ; utilise quoi = « page » pour la voir)") }); }
        if (quoi === "page" || quoi === "zone") {
          if (images >= 4) { reste.push(n); continue; }
          const z = quoi === "page" ? [0, 0, 100, 100] : (Array.isArray(e.zone) ? e.zone : []).map(v => Math.max(0, Math.min(100, Math.round(+v) || 0))); if (z.length !== 4) return "Zone attendue : [gauche, haut, largeur, hauteur] en pourcentage de la page.";
          z[2] = Math.min(z[2], 100 - z[0]); z[3] = Math.min(z[3], 100 - z[1]); if (z[2] < 1 || z[3] < 1) return "Zone vide ou hors de la page.";
          await montrer("doc:" + code + "-p" + n + "-z" + z.join("_"), { toile: await doc.zone(n, z) }, "page " + n);
        }
        if (quoi === "tout" || quoi === "images") { let k = 0; for (const x of await doc.images(n)) { k++; if (images >= MAX_IMAGES) { if (!reste.includes(n)) reste.push(n); continue; } if (k <= (+e.a_partir || 0)) continue; try { await montrer("doc:" + code + "-p" + n + "-i" + k, await x.donner(), "page " + n + ", " + x.note); } catch { /* image abîmée : ignorée */ } } }
      }
      if (reste.length) blocs.push({ type: "text", text: "Il reste des images aux pages " + reste.join(", ") + " : refais un appel pour ces pages" + (pages.length === 1 ? ", avec a_partir = " + ((+e.a_partir || 0) + images) : "") + "." });
      if (!images && (quoi === "images" || quoi === "tout")) blocs.push({ type: "text", text: "Aucune image rangée dans ces pages. S'il y a un schéma dessiné, prends-le avec quoi = « zone » (ou « page »)." });
      return blocs;
    } catch (err) { return "Extraction impossible : " + (err && err.message || err); }
  }
  // L'image d'un repère : gardée sur l'appareil, sinon refaite depuis le document.
  const encours = new Map();
  function image(repere, garde) {
    const cle = garde.id + repere; if (encours.has(cle)) return encours.get(cle);
    const p = (async () => {
      const connue = await garde.get(repere); if (connue) return connue;
      const [, code, n, quoi] = new RegExp(REPERE.source).exec(repere) || [], ref = garde.refs[code]; if (!ref) return "";
      const doc = await ouvrir(ref, garde); let r;
      if (quoi[0] === "i") { const x = (await doc.images(+n))[+quoi.slice(1) - 1]; if (!x) return ""; r = await x.donner(); } else r = { toile: await doc.zone(+n, quoi.slice(1).split("_").map(Number)) };
      const a = r.adresse || adresse(r.toile); await garde.put(repere, a); return a;
    })().catch(() => "");
    encours.set(cle, p); p.finally(() => encours.delete(cle)); return p;
  }
  // Remplace tous les repères d'un texte (page, svg, markdown) par les vraies images. Un repère inconnu est laissé tel quel.
  async function remplacer(texte, garde) {
    const t = String(texte || ""), reperes = [...new Set(t.match(REPERE) || [])]; if (!reperes.length) return t;
    const vus = new Map(await Promise.all(reperes.map(async r => [r, await image(r, garde)]))); return t.replace(REPERE, r => vus.get(r) || r);
  }
  // Commandes d'une application : « doc:… » seul devient les octets de l'image (base64).
  async function pourApplication(v, garde) {
    if (typeof v === "string") return new RegExp("^" + REPERE.source + "$").test(v) ? (await image(v, garde)).split(",")[1] || v : v;
    if (Array.isArray(v)) return Promise.all(v.map(x => pourApplication(x, garde)));
    if (v && typeof v === "object") return Object.fromEntries(await Promise.all(Object.entries(v).map(async ([k, x]) => [k, await pourApplication(x, garde)])));
    return v;
  }
  window.GDBExtraction = { OUTIL, REPERE, executer, image, remplacer, pourApplication, contient: t => new RegExp(REPERE.source).test(String(t || "")) };
})();

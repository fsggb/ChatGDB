// Lecture de la base de connaissances (connaissances/base.sqlite, construite par scripts/base-sqlite.mjs depuis les fiches Markdown).
// Un seul moteur pour l'Aide et pour ChatGDB. « ouvrir » reçoit SQLite et les octets de la base ; tout le reste est en lecture seule.
import { mots, norme } from "./mots.js";
export function ouvrir(SQL, octets) {
  const db = new SQL.Database(octets), prepares = {};
  const lire = (q, p = []) => { const s = prepares[q] || (prepares[q] = db.prepare(q)), l = []; s.bind(p); while (s.step()) l.push(s.getAsObject()); s.reset(); return l; };
  const json = t => { try { return JSON.parse(t); } catch { return []; } };
  // Mot absent de la base (faute de frappe, dictée) : le mot connu le plus proche, à une ou deux lettres près
  function proche(m) {
    if (m.length < 5) return [];
    const max = m.length > 7 ? 2 : 1; let mieux = [], d0 = max + 1;
    for (const { mot, nb } of lire("SELECT mot, nb FROM mots WHERE length(mot) BETWEEN ? AND ? AND substr(mot, 1, 1) = ?", [m.length - max, m.length + max, m[0]])) {
      const d = distance(m, mot, max); if (d < d0) { d0 = d; mieux = [{ mot, nb }]; } else if (d === d0 && d <= max) mieux.push({ mot, nb });
    }
    return mieux.sort((a, b) => b.nb - a.nb).slice(0, 2).map(x => x.mot);
  }
  // Notes par section : somme des poids (calculés à la construction, méthode BM25) des mots de la question
  function noter(requete) {
    const notes = new Map(), vus = new Set(mots(requete).slice(0, 24));
    for (const m of vus) {
      let l = lire("SELECT places FROM mots WHERE mot = ?", [m]), poids = 1;
      if (!l.length) { poids = 0.6; l = lire("SELECT places FROM mots WHERE mot > ? AND mot < ? ORDER BY nb DESC LIMIT 3", [m, m + "~"]); if (!l.length || m.length < 4) l = proche(m).flatMap(x => lire("SELECT places FROM mots WHERE mot = ?", [x])); }
      for (const { places } of l) { let n = 0; for (const c of places.split(" ")) { const i = c.indexOf(":"); n += parseInt(c.slice(0, i), 36); const o = notes.get(n) || { s: 0, k: new Set() }; o.s += poids * parseInt(c.slice(i + 1), 36); o.k.add(m); notes.set(n, o); } }
    }
    return [...notes].map(([n, o]) => ({ n, s: o.s * (0.4 + 0.6 * o.k.size / vus.size) })).sort((a, b) => b.s - a.s);
  }
  // Meilleures sections : { id, titre, theme, section, texte }. « prefere » : thème favorisé ; « max » : sections par fiche.
  function sections(requete, { theme = "", prefere = "", n = 8, max = 2 } = {}) {
    const th = norme(theme), pr = norme(prefere), par = {}, r = [];
    let cand = noter(requete).slice(0, 80).map(({ n, s }) => ({ s, l: lire("SELECT s.titre AS section, s.texte, f.id, f.titre, f.theme, f.type, f.resume FROM sections s JOIN fiches f ON f.n = s.fiche WHERE s.n = ?", [n])[0] }))
      .filter(x => x.l && (!th || norme(x.l.theme) === th)).map(x => ({ ...x.l, note: x.s * (pr && norme(x.l.theme) === pr ? 1.6 : 1) * (x.l.type === "document" ? 0.9 : 1) * (/^Où le trouver/.test(x.l.section) ? 0.5 : 1) })).sort((a, b) => b.note - a.note);
    // « Questions auxquelles la fiche répond » ne contient pas de réponse : sa note va à la meilleure vraie section de la fiche
    const estQ = c => /^questions auxquelles/i.test(c.section), aide = {};
    for (const c of cand) if (estQ(c)) aide[c.id] = c;
    cand = cand.filter(c => !estQ(c));
    for (const [id, q] of Object.entries(aide)) { const c = cand.find(x => x.id === id); if (c) c.note += q.note * 0.4; else cand.push({ ...q, note: q.note * 0.7, section: "", texte: q.resume }); }
    cand.sort((a, b) => b.note - a.note);
    for (const c of cand) { if ((par[c.id] = (par[c.id] || 0) + 1) > max) continue; if (r.length && c.note < r[0].note * 0.25) break; r.push(c); if (r.length >= n) break; }
    return r;
  }
  return {
    sections,
    chercher(requete, theme) {
      return sections(requete, { theme, n: 8 }).map(c => ({ id: c.id, titre: c.titre, theme: c.theme, section: c.section, resume: c.resume.slice(0, 220), extrait: (c.texte || c.resume).replace(/\s+/g, " ").slice(0, 420) }));
    },
    fiche(id, section) {
      const f = lire("SELECT * FROM fiches WHERE id = ?", [String(id || "")])[0]; if (!f) return null;
      let s = lire("SELECT titre, texte FROM sections WHERE fiche = ? ORDER BY ordre", [f.n]);
      if (section) { const v = norme(section), c = s.filter(x => norme(x.titre).includes(v)); if (c.length) s = c; }
      return { id: f.id, titre: f.titre, theme: f.theme, type: f.type, resume: f.resume, mots_cles: json(f.mots_cles), sources: json(f.sources), liens: json(f.liens), fichier: f.fichier, sections: s.map(x => x.titre).filter(Boolean), contenu: s.map(x => (x.titre ? "## " + x.titre + "\n" : "") + x.texte).join("\n\n") };
    },
    // La carte : ce que la base contient et où. Sans thème : les thèmes ; avec un thème : toutes ses fiches et leurs sections.
    carte(theme) {
      const th = norme(theme);
      if (!th) return lire("SELECT theme, description, (SELECT COUNT(*) FROM fiches f WHERE f.theme = t.theme) AS fiches FROM themes t ORDER BY theme");
      return lire("SELECT n, id, titre, theme FROM fiches ORDER BY titre").filter(f => norme(f.theme) === th).map(f => ({ id: f.id, titre: f.titre, sections: lire("SELECT titre FROM sections WHERE fiche = ? AND titre <> '' ORDER BY ordre", [f.n]).map(x => x.titre) }));
    }
  };
}
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp = null;
  for (let i = 1; i <= a.length; i++) {
    const c = [i]; let min = i;
    for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); if (c[j] < min) min = c[j]; }
    if (min > max) return max + 1; pp = p; p = c;
  }
  return p[b.length];
}

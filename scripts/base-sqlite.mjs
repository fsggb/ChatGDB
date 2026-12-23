// Construit connaissances/base.sqlite (la mémoire de l'Aide et de ChatGDB) et connaissances/carte.json (ce qu'elle contient, où chercher).
// Lancé par scripts/connaissances.mjs. Aucune installation : SQLite est dans cloudflare/sqlite/.
//   fiches(n, id, titre, theme, type, resume, mots_cles, sources, liens, fichier)      une ligne par fiche
//   sections(n, fiche, ordre, titre, texte)                                            la recherche se fait section par section
//   mots(mot, nb, places)    index : places = « écart:poids … » en base 36 (écart avec la section précédente, poids BM25)
//   themes(theme, description)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { mots } from '../cloudflare/src/mots.js';
const DOSSIER = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../cloudflare/sqlite');
export async function construire(racine, fiches) {
  const SQL = await createRequire(import.meta.url)(path.join(DOSSIER, 'sql-wasm.js'))({ wasmBinary: fs.readFileSync(path.join(DOSSIER, 'sql-wasm.wasm')) });
  const db = new SQL.Database(), themes = JSON.parse(fs.readFileSync(path.join(racine, 'themes.json'), 'utf8'));
  db.run(`PRAGMA page_size = 4096;
    CREATE TABLE fiches (n INTEGER PRIMARY KEY, id TEXT UNIQUE, titre TEXT, theme TEXT, type TEXT, resume TEXT, mots_cles TEXT, sources TEXT, liens TEXT, fichier TEXT);
    CREATE TABLE sections (n INTEGER PRIMARY KEY, fiche INTEGER, ordre INTEGER, titre TEXT, texte TEXT);
    CREATE INDEX sections_fiche ON sections (fiche, ordre);
    CREATE TABLE mots (mot TEXT PRIMARY KEY, nb INTEGER, places TEXT) WITHOUT ROWID;
    CREATE TABLE themes (theme TEXT PRIMARY KEY, description TEXT) WITHOUT ROWID; BEGIN;`);
  const erreurs = [], docs = []; let n = 0;
  fiches.forEach((f, i) => {
    db.run('INSERT INTO fiches VALUES (?,?,?,?,?,?,?,?,?,?)', [i + 1, f.id, f.titre, f.theme, f.type, f.resume, JSON.stringify(f.mots_cles), JSON.stringify(f.sources), JSON.stringify(f.liens), f.fichier]);
    const parts = f.contenu.split(/^##\s+(.+)$/m), blocs = [['', parts[0].trim()]];
    for (let k = 1; k < parts.length; k += 2) blocs.push([parts[k].trim(), parts[k + 1].trim()]);
    const entete = [...mots(f.titre), ...mots(f.titre), ...mots(f.mots_cles.join(' '))];
    blocs.forEach(([titre, texte], ordre) => {
      if (!texte && !titre) { if (ordre) return; texte = f.resume; }
      db.run('INSERT INTO sections VALUES (?,?,?,?,?)', [++n, i + 1, ordre, titre, texte]);
      const tf = new Map(), plus = (l, p) => l.forEach(m => tf.set(m, (tf.get(m) || 0) + p));
      const corps = mots(texte); plus(corps, 1); plus(mots(titre), 3); plus(entete, 1); if (!ordre) plus(mots(f.resume), 1);
      docs.push({ n, tf, l: corps.length + 20 });
    });
  });
  const moyenne = docs.reduce((t, d) => t + d.l, 0) / docs.length, index = new Map();
  for (const d of docs) for (const [m, t] of d.tf) { let l = index.get(m); if (!l) index.set(m, l = []); l.push([d.n, t * 2.2 / (t + 1.2 * (0.35 + 0.65 * d.l / moyenne))]); }
  for (const [m, l] of [...index].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
    const rare = Math.log(1 + (docs.length - l.length + 0.5) / (l.length + 0.5)); let avant = 0;
    db.run('INSERT INTO mots VALUES (?,?,?)', [m, l.length, l.map(([k, p]) => { const e = k - avant; avant = k; return e.toString(36) + ':' + Math.max(1, Math.round(p * rare * 20)).toString(36); }).join(' ')]);
  }
  const parTheme = {}; for (const f of fiches) (parTheme[f.theme] ||= []).push(f);
  for (const t of Object.keys(parTheme).sort()) { if (!themes[t]) erreurs.push(`thème sans description dans connaissances/themes.json : ${t}`); db.run('INSERT INTO themes VALUES (?,?)', [t, themes[t] || '']); }
  db.run('COMMIT; VACUUM;');
  const octets = db.export(); fs.writeFileSync(path.join(racine, 'base.sqlite'), octets);
  fs.writeFileSync(path.join(racine, 'carte.json'), JSON.stringify({ base: 'base.sqlite', fiches: fiches.length, sections: n, mots: index.size,
    mode_emploi: 'chercher_connaissances(requete, theme) → sections les plus proches ; lire_fiche(id, section) → texte complet ; carte_connaissances(theme) → toutes les fiches d’un thème',
    themes: Object.keys(parTheme).sort().map(t => ({ theme: t, description: themes[t] || '', fiches: parTheme[t].map(f => ({ id: f.id, titre: f.titre, sections: f.contenu.split('\n').filter(x => /^## /.test(x)).map(x => x.slice(3).trim()) })) })) }));
  console.log(`base.sqlite : ${fiches.length} fiches, ${n} sections, ${index.size} mots, ${Math.round(octets.length / 1024)} Ko`);
  return erreurs;
}

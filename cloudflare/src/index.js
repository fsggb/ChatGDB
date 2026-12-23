// Worker de l'outil ChatGDB : sert uniquement les fichiers statiques de ChatGDB. Il n'est joignable que par la liaison
// de service du Worker « intranet » (workers_dev désactivé), qui a déjà vérifié que la personne est membre connecté.
import FICHIERS from "./files.json";
import initSqlJs from "../sqlite/sql-wasm.js";
import WASM from "../sqlite/sql-wasm.wasm";
import OCTETS from "../../connaissances/base.sqlite";
import { ouvrir } from "./base.js";
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".mp4": "video/mp4", ".pdf": "application/pdf" };
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
// Base de connaissances : ouverte une fois par instance du Worker, en mémoire et en lecture seule.
let base = null;
const lireBase = () => base || (base = initSqlJs({ instantiateWasm(imports, suite) { const i = new WebAssembly.Instance(WASM, imports); suite(i, WASM); return i.exports; } }).then(SQL => ouvrir(SQL, new Uint8Array(OCTETS))).catch(e => { base = null; throw e; }));
const enJson = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff" } });
async function connaissances(url) {
  const q = url.searchParams, b = await lireBase(), quoi = url.pathname.replace("/connaissances/api/", "");
  if (quoi === "chercher") return enJson(b.chercher((q.get("q") || "").slice(0, 400), (q.get("theme") || "").slice(0, 40)));
  if (quoi === "sections") return enJson(b.sections((q.get("q") || "").slice(0, 600), { theme: (q.get("theme") || "").slice(0, 40), prefere: (q.get("prefere") || "").slice(0, 40), n: Math.min(12, +q.get("n") || 6) }));
  if (quoi === "fiche") { const f = b.fiche(q.get("id"), (q.get("section") || "").slice(0, 120)); return f ? enJson(f) : enJson({ erreur: "Fiche introuvable" }, 404); }
  if (quoi === "carte") return enJson(b.carte((q.get("theme") || "").slice(0, 40)));
  return enJson({ erreur: "Adresse inconnue" }, 404);
}
export default {
  async fetch(req) {
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Méthode refusée.", { status: 405 });
    let p = decodeURIComponent(new URL(req.url).pathname);
    if (p.startsWith("/connaissances/api/")) { try { return await connaissances(new URL(req.url)); } catch (e) { console.error("BASE " + String(e && e.stack || e).slice(0, 500)); return enJson({ erreur: "Base de connaissances indisponible" }, 503); } }
    if (p === "/connaissances/base.sqlite") return new Response(OCTETS, { headers: { "content-type": "application/vnd.sqlite3", "x-content-type-options": "nosniff" } });
    const fiche = /^\/connaissances\/fiches\/([a-z0-9-]+)\.json$/.exec(p);   // page connaissances/index.html
    if (fiche) { try { const f = (await lireBase()).fiche(fiche[1]); return f ? enJson(f) : enJson({ erreur: "Fiche introuvable" }, 404); } catch { return enJson({ erreur: "Base de connaissances indisponible" }, 503); } }
    if (p.endsWith("/")) p += "index.html";
    const cle = p.replace(/^\//, ""), f = FICHIERS[cle];
    if (!f) return new Response("Introuvable.", { status: 404 });
    const ext = cle.slice(cle.lastIndexOf(".")).toLowerCase();
    return new Response(req.method === "HEAD" ? null : (f.type === "text" ? f.data : b64(f.data)), { headers: { "content-type": MIME[ext] || "application/octet-stream", "x-content-type-options": "nosniff" } });
  }
};

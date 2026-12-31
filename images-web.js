// Images d'internet dans les artefacts. L'aperçu tourne dans un cadre isolé, sans réseau : une page ne peut donc rien envoyer dehors, mais ses photos ne s'affichaient pas non plus.
// Ici, le cadre DEMANDE l'image à ChatGDB, qui la télécharge et la lui rend en données. Elle s'affiche, et sert aussi de texture (canvas, WebGL), ce qu'une image d'un autre site interdit d'ordinaire.
// - Sites sûrs (grandes bibliothèques d'images publiques) : chargées d'office. Une adresse demandée là ne peut pas servir à faire sortir une information vers un inconnu.
// - Autre site : rien ne part sans le clic de la personne (barre au-dessus de l'aperçu).
window.GDBImages = (() => {
  "use strict";
  const SURS = /(^|\.)(wikimedia\.org|wikipedia\.org|nasa\.gov|esa\.int|esahubble\.org|eso\.org|noaa\.gov|usgs\.gov|bnf\.fr|geopf\.fr|ign\.fr|fsggb\.fr)$|^(fsggb\.github\.io|raw\.githubusercontent\.com|images\.unsplash\.com)$/i;
  const PAR_CADRE = 60, COTE = 2048, LOURD = 700000, MAX = 30e6, acceptes = new Set(), memoire = new Map(), cadres = new Map();
  const site = u => { try { const x = new URL(u); return x.protocol === "https:" && !x.username && !x.port && u.length < 1500 ? x.hostname : ""; } catch { return ""; } };
  const permis = u => { const h = site(u); return !!h && (SURS.test(h) || acceptes.has(h)); };
  const enDonnees = b => new Promise((ok, non) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => non(f.error); f.readAsDataURL(b); });

  // Télécharge, et réduit les très grandes photos : l'aperçu reste fluide sur un petit appareil
  async function telecharger(u) {
    const x = new URL(u); if (/wikimedia\.org$/.test(x.hostname) && /Special:(FilePath|Redirect\/file)/i.test(decodeURIComponent(x.pathname)) && !x.searchParams.has("width")) x.searchParams.set("width", "2048");
    let b = null;
    try { const r = await fetch(x.href, { credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(20000) }); if (r.ok) b = await r.blob(); else if (r.status === 404) return null; } catch { /* le site ne laisse pas lire ses images d'une autre page : le serveur s'en charge */ }
    if (!b || !/^image\//.test(b.type)) {
      const o = await Hub.call("outil", { nom: "voir_image", input: { url: x.href }, urls: [x.href] }), i = Array.isArray(o.resultat) && o.resultat[0] && o.resultat[0].source; if (!i) return null;
      const t = atob(i.data), v = new Uint8Array(t.length); for (let n = 0; n < t.length; n++) v[n] = t.charCodeAt(n); b = new Blob([v], { type: i.media_type });
    }
    if (b.size > MAX) return null;
    if (/svg|gif/.test(b.type)) return b.size < 5e6 ? enDonnees(b) : null;
    const m = await createImageBitmap(b), k = Math.min(1, COTE / Math.max(m.width, m.height)); if (k === 1 && b.size < LOURD) return enDonnees(b);
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(m.width * k)); c.height = Math.max(1, Math.round(m.height * k)); c.getContext("2d").drawImage(m, 0, 0, c.width, c.height); m.close();
    return c.toDataURL("image/webp", .9);
  }
  const donner = u => { if (!memoire.has(u)) { const p = telecharger(u).catch(() => null); memoire.set(u, p); p.then(d => { if (!d) memoire.delete(u); }); if (memoire.size > 80) memoire.delete(memoire.keys().next().value); } return memoire.get(u); };

  // Dans le cadre, avant tout script de la page : <img>, new Image(), fetch d'une image, images de fond et <image> d'un dessin passent par ChatGDB
  const RELAIS = "<script>(()=>{const W=/^https:\\/\\//i,U=/url\\(\\s*([\"']?)(https:[^\"')]+)\\1\\s*\\)/gi,at={},m=new Map(),E=window.__gdbImages={attente:0},P=HTMLImageElement.prototype,S=Object.getOwnPropertyDescriptor(P,'src'),C=Object.getOwnPropertyDescriptor(P,'complete'),D=P.decode,A=Element.prototype.setAttribute;let n=0;"
    + "addEventListener('message',e=>{const x=e.data;if(e.source===parent&&x&&at[x.gdbImage]){at[x.gdbImage](x.d);delete at[x.gdbImage]}});"
    + "const dem=u=>{if(!m.has(u)){E.attente++;m.set(u,new Promise(ok=>{const i='i'+(++n);at[i]=ok;parent.postMessage({gdbDemande:i,u},'*')}).then(d=>{setTimeout(()=>E.attente--,60);return d}))}return m.get(u)};"
    + "const poser=(i,v)=>{i.__u=v;i.__p=dem(v).then(d=>{if(i.__u!==v)return;i.__p=null;if(d)S.set.call(i,d);else i.dispatchEvent(new Event('error'))})};"
    + "Object.defineProperty(P,'src',{configurable:true,enumerable:true,get(){return this.__u||S.get.call(this)},set(v){v=String(v);if(W.test(v))poser(this,v);else{this.__u=this.__p=null;S.set.call(this,v)}}});"
    + "Object.defineProperty(P,'complete',{configurable:true,get(){return this.__p?false:C.get.call(this)}});P.decode=function(){return this.__p?this.__p.then(()=>D.call(this)):D.call(this)};"
    + "Element.prototype.setAttribute=function(k,v){if(this instanceof HTMLImageElement&&/^src$/i.test(k)&&W.test(v))this.src=v;else A.call(this,k,v)};"
    + "const F=window.fetch;window.fetch=async(a,o)=>{const u=String(a&&a.url||a);if(!W.test(u)||!/\\.(jpe?g|png|webp|gif|avif|svg)(\\?|$)|Special:FilePath/i.test(u))return F(a,o);const d=await dem(u);if(!d)throw new TypeError('Failed to fetch');const [t,b]=d.split(','),z=atob(b),v=new Uint8Array(z.length);for(let i=0;i<z.length;i++)v[i]=z.charCodeAt(i);return new Response(v,{headers:{'content-type':/data:([^;,]+)/.exec(t)[1]}})};"
    + "const css=async t=>{for(const x of [...t.matchAll(U)]){if(/\\.(woff2?|ttf|otf|css)\\b/i.test(x[2]))continue;const d=await dem(x[2]);if(d)t=t.split(x[0]).join('url(\"'+d+'\")')}return t};"
    + "const voir=e=>{if(e.nodeType!==1)return;const g=e.getAttribute('data-gdb-src');if(e instanceof HTMLImageElement){const v=g||(W.test(e.getAttribute('src')||'')&&!e.__u?e.getAttribute('src'):'');if(v){e.removeAttribute('data-gdb-src');poser(e,v)}}"
    + "else if(g||/^image$/i.test(e.tagName)){const v=g||e.getAttribute('href')||e.getAttribute('xlink:href')||'';if(W.test(v)){e.removeAttribute('data-gdb-src');dem(v).then(d=>d&&A.call(e,'href',d))}}"
    + "else if(e.tagName==='STYLE'&&/url\\(\\s*[\"']?https:/i.test(e.textContent))css(e.textContent).then(t=>{if(t!==e.textContent)e.textContent=t});"
    + "const s=e.getAttribute('style');if(s&&/url\\(\\s*[\"']?https:/i.test(s))css(s).then(t=>{if(t!==s&&e.getAttribute('style')===s)A.call(e,'style',t)})};"
    + "new MutationObserver(l=>l.forEach(x=>{if(x.type==='attributes')voir(x.target);else x.addedNodes.forEach(e=>{if(e.nodeType===3&&e.parentNode)e=e.parentNode;voir(e);if(e.querySelectorAll)e.querySelectorAll('img,image,style,[style],[data-gdb-src]').forEach(voir)})})).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['style']})})()<\/script>";
  // Les adresses écrites dans la page sont mises de côté : sans cela, le cadre les refuse aussitôt et la page croit l'image absente (onerror)
  const ranger = html => String(html).replace(/<(img|image)\b[^>]*>/gi, b => b.replace(/\ssrcset\s*=\s*(["'])[^"']*https:[^"']*\1/gi, "").replace(/\s(?:src|href|xlink:href)\s*=\s*(["'])(https:[^"'`$]+)\1/i, ' data-gdb-src="$2"'));
  const preparer = html => RELAIS + ranger(html);

  addEventListener("message", async e => {
    const x = e.data; if (!x || typeof x.gdbDemande !== "string" || typeof x.u !== "string") return;
    const c = [...cadres.values()].find(k => k.f.contentWindow === e.source); if (!c) return;
    const rendre = d => { try { c.f.contentWindow.postMessage({ gdbImage: x.gdbDemande, d }, "*"); } catch { /* cadre fermé */ } };
    if (++c.n > PAR_CADRE || !site(x.u)) return rendre(null);
    if (!permis(x.u)) { c.refus.add(site(x.u)); c.signaler(c); return rendre(null); }
    const d = await donner(x.u); if (!d) { c.absentes.push(x.u); c.signaler(c); } rendre(d);
  });
  // Suit un cadre : « signaler » reçoit { refus : sites en attente d'accord, absentes : adresses introuvables }
  function suivre(f, signaler = () => {}) { for (const [k, c] of cadres) if (!c.f.isConnected && c.f !== f && Date.now() - c.t > 30000) cadres.delete(k); const c = { f, n: 0, refus: new Set(), absentes: [], signaler, t: Date.now() }; cadres.set(f, c); return c; }

  // Dessin SVG affiché comme une image : ses photos doivent être dans le fichier
  async function integrer(svg) {
    let t = String(svg); const l = [...new Set([...t.matchAll(/<image\b[^>]*?\s(?:xlink:)?href\s*=\s*["'](https:[^"']+)["']/gi)].map(m => m[1]))].slice(0, 20);
    for (const brut of l) { const u = brut.replace(/&amp;/g, "&"), d = permis(u) ? await donner(u) : null; if (d) t = t.split(brut).join(d); } return t;
  }
  // Barre au-dessus de l'aperçu : ce qui manque est dit, et la personne décide
  function barre(c, refaire) {
    const p = c.f.parentElement; if (!p) return; let b = p.querySelector(".imgbar"); if (!b) { b = document.createElement("div"); b.className = "appbar imgbar"; b.setAttribute("role", "status"); p.prepend(b); }
    b.textContent = ""; const s = document.createElement("span"), h = [...c.refus]; b.append(s);
    if (h.length) { s.textContent = "Des images viennent de " + h.slice(0, 3).join(", ") + (h.length > 3 ? "…" : "") + "."; const k = document.createElement("button"); k.type = "button"; k.className = "btn"; k.textContent = "Afficher ces images"; k.onclick = () => { h.forEach(x => acceptes.add(x)); refaire(); }; b.append(k); }
    else s.textContent = c.absentes.length + (c.absentes.length > 1 ? " images introuvables sur internet : demandez à ChatGDB de les remplacer." : " image introuvable sur internet : demandez à ChatGDB de la remplacer.");
  }
  const oublier = f => cadres.delete(f);
  return { preparer, suivre, integrer, barre, oublier };
})();

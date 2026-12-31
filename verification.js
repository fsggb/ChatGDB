// ChatGDB regarde ce qu'il vient de produire. La personne voit d'abord le résultat, tout de suite ; puis ChatGDB en reçoit une image, la compare à la demande et corrige si besoin.
// Page web : elle tourne dans un cadre isolé (aucun accès au site, aucun réseau ; les photos d'internet lui sont remises par images-web.js) qui renvoie son contenu APRÈS exécution de ses scripts ; on en fait une image ici.
window.GDBVue = (() => {
  "use strict";
  const LARGE = 1100, HAUT = 2600, COTE = 1500;
  const CSP = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; form-action 'none'; base-uri 'none'; frame-src 'none'; connect-src 'none'\">";
  // Exécuté dans le cadre isolé : erreurs de script, débordement, images absentes, puis le contenu tel qu'il est affiché
  // Hors de l'écran, le navigateur gèle les animations et vide les dessins 3D : ils sont entretenus ici, sinon ChatGDB verrait une page vide là où la personne voit la scène.
  const TEMOIN = "<script>(()=>{const er=[],G=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return G.call(this,t,/webgl/.test(t)?Object.assign({},o,{preserveDrawingBuffer:true}):o)};window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);window.cancelAnimationFrame=clearTimeout;addEventListener('error',e=>{if(e.message)er.push(String(e.message).slice(0,160))});const rendre=()=>{const d=document,c=d.documentElement.cloneNode(true),vs=[...d.querySelectorAll('canvas')];c.querySelectorAll('canvas').forEach((x,i)=>{try{const m=d.createElement('img');m.src=vs[i].toDataURL();m.setAttribute('style',(x.getAttribute('style')||'')+';width:'+vs[i].clientWidth+'px;height:'+vs[i].clientHeight+'px');if(x.className)m.className=x.className;x.replaceWith(m)}catch{}});c.querySelectorAll('script,noscript,meta').forEach(x=>x.remove());parent.postMessage({gdbVue:'CLE',html:new XMLSerializer().serializeToString(c),w:d.documentElement.scrollWidth,l:innerWidth,h:Math.max(d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0),er:er.slice(0,5),abs:[...d.images].filter(i=>!i.naturalWidth).length,vide:!d.body||!(d.body.innerText.trim()||d.querySelector('img,svg,canvas,input,button'))},'*')};const finir=n=>window.__gdbImages&&__gdbImages.attente>0&&n<50?setTimeout(finir,200,n+1):setTimeout(rendre,700);addEventListener('load',()=>finir(0))})()<\/script>";
  const charger = u => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => non(new Error("image illisible")); i.src = u; });
  function jpeg(i, w, h) {
    const k = Math.min(1, COTE / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); return { m: "image/jpeg", d: c.toDataURL("image/jpeg", .85).split(",")[1] };
  }
  async function page(html) {
    const cle = Math.random().toString(36).slice(2), f = document.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
    f.style.cssText = "position:fixed;left:-20000px;top:0;width:" + LARGE + "px;height:800px;border:0;visibility:hidden";
    const IW = window.GDBImages; let suivi = null;
    try {
      const v = await new Promise((ok, non) => {
        const fin = setTimeout(() => { removeEventListener("message", lire); non(new Error("trop long")); }, 14000);
        const lire = e => { if (e.source === f.contentWindow && e.data && e.data.gdbVue === cle) { clearTimeout(fin); removeEventListener("message", lire); ok(e.data); } };
        addEventListener("message", lire); if (IW) suivi = IW.suivre(f); f.srcdoc = CSP + TEMOIN.replace("CLE", cle) + (IW ? IW.preparer(html) : html); document.body.append(f);
      });
      const h = Math.min(HAUT, Math.max(200, +v.h || 800)), notes = [];
      if (v.vide) notes.push("la page est VIDE à l'écran"); if (v.er && v.er.length) notes.push("erreurs de script : " + v.er.map(String).join(" ; ")); if (v.w > v.l + 4) notes.push("la page déborde en largeur (" + v.w + " px pour " + v.l + ")"); if (v.abs) notes.push(v.abs + " image(s) ne s'affichent pas"); if (suivi && suivi.absentes.length) notes.push("adresses d'images introuvables (à remplacer par une adresse vérifiée avec voir_image) : " + suivi.absentes.slice(0, 5).join(" , ")); if (suivi && suivi.refus.size) notes.push("images en attente de l'accord de la personne, un bouton le lui propose : " + [...suivi.refus].join(", ")); if (v.h > HAUT) notes.push("page longue : seul le haut (" + HAUT + " px sur " + v.h + ") est montré");
      // Le contenu a déjà été exécuté : il n'est plus que dessiné, dans une image (aucun script n'y tourne)
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + LARGE + '" height="' + h + '"><foreignObject width="100%" height="100%">' + String(v.html) + "</foreignObject></svg>";
      try { return { image: jpeg(await charger("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)), LARGE, h), notes }; } catch { return { image: null, notes }; }
    } finally { f.remove(); if (IW) IW.oublier(f); }
  }
  async function dessin(svg) {
    const i = await charger("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)).catch(() => null); if (!i) return { image: null, notes: ["le dessin SVG est invalide : il ne s'affiche pas"] };
    const w = i.naturalWidth || 800, h = i.naturalHeight || 600, k = Math.max(1, 900 / Math.max(w, h)); return { image: jpeg(i, w * k, h * k), notes: [] };
  }
  const CONSIGNE = "[VÉRIFICATION AUTOMATIQUE, invisible pour la personne] Voici ce qu'elle voit en ce moment. Compare avec TOUT ce qu'elle a demandé : le sujet, chaque élément voulu, les textes, les couleurs, les proportions, la lisibilité, rien de coupé, de superposé ni de vide. Sois exigeant : regarde l'image, pas ton code.\n- Si tout correspond, réponds uniquement : CONFORME\n- Sinon, corrige : renvoie l'artefact COMPLET avec le même id, sans rien écrire d'autre.\n- Si un écart ne peut pas être corrigé et que tu ne l'as pas déjà dit dans ta réponse, réponds : À SAVOIR : puis une seule phrase simple pour la personne.";
  return { voir: async (type, contenu) => type === "svg" ? dessin(window.GDBImages ? await GDBImages.integrer(contenu) : contenu) : page(contenu), CONSIGNE };
})();

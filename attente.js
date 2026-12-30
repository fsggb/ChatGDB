/* L'attente de ChatGDB, une seule pour toute la fédération (choix du responsable, 30/12/2026) : le voyage de la galaxie au Soleil, puis l'éclipse.
   Emploi : charger ce fichier, puis écrire <gdb-attente></gdb-attente> là où l'on attend (attribut largeur="380" ; hauteur = moitié). Rien d'autre à faire :
   le thème clair ou sombre est lu sur le fond de la page ; l'animation continue si le bloc est redessiné ; elle s'arrête dès qu'il disparaît.
   Appareil lent : dessin moins fin, puis 30 images par seconde, puis image fixe. « Animations réduites » : image fixe.
   La boutique en garde une copie (SCRIPT_AttenteChatGDB.html) : après une modification ici, relancer la copie (docs/noyau.md). Images : SOURCES.md. */
(() => {
  "use strict";
  if (window.GdbAttente || !window.customElements) return;
  const moi = document.currentScript, BASE = window.GDB_ATTENTE_BASE || (moi && moi.src ? new URL(".", moi.src).href : "https://fsggb.github.io/ChatGDB/");
  const DUREE=14, TOTAL=17.6, RL=1.045; // la Lune est à peine plus grande que le Soleil dans le ciel : c'est ce qui rend l'éclipse totale possible
  const li=(a,b,t)=>Math.min(1,Math.max(0,(t-a)/(b-a))), dou=(a,b,t)=>{const u=li(a,b,t);return u*u*(3-2*u)}, mix=(a,b,u)=>a+(b-a)*u;
  let g0=7;const al=()=>(g0=(g0*16807)%2147483647)/2147483647;
  const ET=Array.from({length:1500},()=>({x:(al()-.5)*3.4,y:(al()-.5)*2.4,z:al()*6,m:.35+al()**4*1.6,c:['#ffffff','#cfe0ff','#fff0d6','#ffd9b0','#bcd2ff'][al()*5|0]}));
  // temps affiché -> temps du récit : courbe lisse, plus lente quand la Lune passe
  const NT=[0,5,10,11.7,15,17.6],NR=[0,5,7.9,9.3,11.4,14],PT=[1,.75,.62,.72,.8,1];
  function rythme(T){T%=TOTAL;let i=0;while(i<4&&T>NT[i+1])i++;const h=NT[i+1]-NT[i],u=(T-NT[i])/h,v=u*u,w=v*u;return (2*w-3*v+1)*NR[i]+(w-2*v+u)*h*PT[i]+(3*v-2*w)*NR[i+1]+(w-v)*h*PT[i+1]}
  function halo(g,x,y,r,c,a){if(a<=0||r<=0)return;const d=g.createRadialGradient(x,y,0,x,y,r);c.forEach(([p,q])=>d.addColorStop(p,q));g.globalAlpha=Math.min(1,a);g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1}
  const BLANC=[[0,'rgba(255,255,255,1)'],[.08,'rgba(255,252,240,.95)'],[.22,'rgba(255,226,160,.42)'],[.5,'rgba(255,180,80,.12)'],[1,'rgba(255,150,50,0)']];
  // la lumière sur fond noir devient de la lumière sur fond transparent ; les blancs purs tirent vers l'or pour rester visibles sur une page blanche
  const TQ=new Float32Array(256*17),TA=new Uint8Array(256*17);for(let m=1;m<256;m++)for(let c=0;c<17;c++){const u=m/255,h=c/16;TQ[m*17+c]=Math.pow(u,(1-h)*.3)/u;TA[m*17+c]=Math.round(255*(1-Math.pow(1-u,1.1+1.3*(1-h))))}
  function enAlpha(g,W,H,sombre){const d=g.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4){const R=a[i],V=a[i+1],B=a[i+2],m=R>V?(R>B?R:B):(V>B?V:B);if(!m){a[i+3]=0;continue}
    if(sombre){const q=255/m;a[i]=R*q;a[i+1]=V*q;a[i+2]=B*q;a[i+3]=m*1.08;continue}
    const mi=(R<V?(R<B?R:B):(V<B?V:B))/m,o=mi>.8?(mi-.8)*5:0;let c=(R-B)/m*3;c=(c>0?c:0)+o;const k=m*17+(c>1?16:c*16+.5|0),q=TQ[k];a[i]=R*q;a[i+1]=V*q*(1-.2*o);a[i+2]=B*q*(1-.68*o);a[i+3]=TA[k]}g.putImageData(d,0,0)}
  // Lune : bord plus sombre (elle est ronde), et contre-jour quand elle passe devant le Soleil
  function lune(g,I,x,y,r,sep,an){g.drawImage(I.lunep,x-r,y-r,2*r,2*r);const o=1-dou(.12,2.1,sep);const d=g.createRadialGradient(x,y,r*.35,x,y,r);d.addColorStop(0,'rgba(4,6,18,0)');d.addColorStop(.8,'rgba(4,6,18,.14)');d.addColorStop(1,'rgba(4,6,18,.5)');g.fillStyle=d;g.beginPath();g.arc(x,y,r*.997,0,7);g.fill();if(o>0){g.fillStyle=`rgba(5,7,20,${0.48*o})`;g.fill()}}
  // la surface du Soleil déborde à peine de la Lune : un fil rose et quelques flammes, comme dans une vraie éclipse
  function flammes(g,x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle='#ff5a7d';g.lineWidth=r*.022;g.shadowColor='#ff3d6a';g.shadowBlur=r*.09;g.beginPath();g.arc(x,y,r*1.004,0,7);g.stroke();g.fillStyle='#ff6f8e';for(const [q,h,l] of [[.5,.085,.05],[.72,.05,.035],[2.35,.1,.045],[3.9,.06,.06],[5.35,.075,.04]]){g.save();g.translate(x,y);g.rotate(q);g.beginPath();g.moveTo(r*.99,-r*l);g.quadraticCurveTo(r*(1+h*1.5),-r*l*.4,r*(1+h),r*l*.5);g.quadraticCurveTo(r*(1+h*.5),r*l*.3,r*.99,r*l);g.fill();g.restore()}g.restore()}
  function dessiner(cv,I,t,k,nuit,taille){t=rythme(t); // k : rayon du Soleil par rapport au petit côté
    const W=cv.width,H=cv.height,S=Math.min(W,H),g=cv.getContext('2d',{willReadFrequently:true}),X=W/2,Y=H/2;t%=DUREE;const tv=t<11.4?t:5.4*(1-dou(11.4,14,t)*.6-li(11.4,14,t)*.4); // retour : la plongée à l'envers, jusqu'au point de départ

    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
    // le logo garde la même taille du début à la fin : clair dans l'espace, marine sur le Soleil et sur la Lune
    const logo=(a,m)=>{if(a<=0)return;const c=S*k*1.42*1.3,f=S*k*1.42*taille/W<64;g.globalAlpha=Math.min(1,a);g.drawImage(I[(m?'marine':'clair')+(f?'fort':'')],X-c/2,Y-c/2,c,c);g.globalAlpha=1};
    // --- étoiles en volume : on les traverse, de moins en moins vite
    const av=t=>3.2*(1-Math.pow(1-li(.9,5.6,t),3)), z0=av(tv), vz=Math.abs(av(tv+.02)-av(tv-.02)), jour=dou(4.4,5.4,tv)*(1-dou(7.55,8.05,t))+(t<11.4?dou(9.35,9.7,t):0);
    const ae=dou(1.1,2.3,tv)*(1-.93*Math.min(1,jour));
    if(ae>.01)for(const e of ET){let z=((e.z-z0)%6+6)%6;if(z<.06)continue;const f=S*.62/z,x=X+e.x*f*1.1,y=Y+e.y*f*1.1;if(x<-20||x>W+20||y<-20||y>H+20)continue;const b=Math.min(1,e.m*(1.5/(z+.35)))*Math.min(1,(6-z)/.8)*ae,r=(nuit?1.7:2.6)*Math.max(.5,S/900*e.m*(.8+.8/(z+.3)));
      const f2=S*.62/(z+vz*1.3),x2=X+e.x*f2*1.1,y2=Y+e.y*f2*1.1;g.globalAlpha=b;if(Math.hypot(x-x2,y-y2)>r*1.6){g.strokeStyle=e.c;g.lineWidth=r*1.3;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}else{g.fillStyle=e.c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
    g.globalAlpha=1;
    // --- galaxie : inclinée, elle se redresse pendant la plongée vers la place réelle du Soleil (bras d'Orion)
    const gal=(ag,z,inc,rot,vers)=>{if(ag<=0)return;const c=S*1.02*z;g.save();g.globalAlpha=ag;g.translate(X,Y);g.rotate(-.3*(1-vers));g.scale(1,inc);g.rotate(rot);g.drawImage(I.galaxie,-c/2-0.0*c,-c/2-.205*c*vers,c,c);g.restore()};
    {const u=li(0,2.7,tv),p=Math.pow(u,1.7);gal(1-dou(1.75,2.6,tv),Math.exp(p*4.3),mix(.52,.95,dou(0,2.2,tv)),mix(-.25,0,dou(0,1.4,tv)),dou(.1,1.35,tv))}
    // --- Soleil
    const d=1+260*Math.pow(1-li(1.7,5.4,tv),3.6),R=S*k/d,vu=dou(1.7,2.3,tv),plein=dou(.05,.45,R/(S*k)),couvre=dou(.72,.96,R/(S*k));
    // position de la Lune, en rayons du Soleil : elle avance, ralentit au centre, repart
    const dep=5.2;let p=t<7.9?-dep*Math.pow(1-li(5.1,7.9,t),1.35):t>9.3?dep*Math.pow(li(9.3,11.4,t),1.35):0;p+=mix(-.03,.03,li(7.7,9.5,t));
    const an=-.2,lx=X+Math.cos(an)*p*R,ly=Y+Math.sin(an)*p*R,sep=Math.abs(p),cache=1-dou(.035,.075,sep),lum=Math.min(1,sep/1.7),luneVue=t>5.1&&t<11.4&&sep<dep-.001;
    if(vu>0){
      const jr=vu*(1-cache);
      // lointain : un point éblouissant ; de près l'œil s'habitue et la surface apparaît
      const eb=vu*(1-plein*.93);if(tv<5.4)halo(g,X,Y,Math.max(R*3.4,S*.42*dou(1.9,3.2,tv)),BLANC,eb);
      if(eb>.25&&tv<5){g.globalAlpha=(eb-.25)*.8;g.strokeStyle='#fff3d8';for(const [a,l] of [[0,.2],[Math.PI/2,.14]]){g.lineWidth=S*.0016;g.beginPath();g.moveTo(X-Math.cos(a)*S*l,Y-Math.sin(a)*S*l);g.lineTo(X+Math.cos(a)*S*l,Y+Math.sin(a)*S*l);g.stroke()}g.globalAlpha=1}
      if(jr>0){const rot=.05*(t-5);g.save();g.translate(X,Y);g.rotate(rot);
        g.globalCompositeOperation='source-over';g.globalAlpha=jr;g.drawImage(I.disquep,-R,-R,2*R,2*R);g.globalCompositeOperation='lighter';
        const q=R*1024/812;g.globalAlpha=jr*.62;g.drawImage(I.uv,-q,-q,2*q,2*q);g.restore();
        }
      // couronne : invisible en plein jour, elle ne sort que lorsque le dernier rayon s'éteint
      const co=vu*(1-dou(.03,.14,sep));if(co>0&&t>7){const q=R*RL/.4085;g.globalAlpha=co;g.drawImage(I.couronne,X-q,Y-q,2*q,2*q);g.globalAlpha=co*.3;g.drawImage(I.couronne,X-q,Y-q,2*q,2*q);g.globalAlpha=1}
      // le logo est posé sur le Soleil ; la Lune, bien éclairée pour qu'on voie ses cratères, passe devant avec le même logo
      halo(g,X,Y,R*2.3,[[0,'rgba(255,190,90,.0)'],[.40,'rgba(255,175,70,.05)'],[.45,'rgba(255,165,60,.22)'],[.6,'rgba(255,140,45,.08)'],[1,'rgba(255,120,30,0)']],jr*plein*lum*lum);
      // anneau de diamant : le dernier, puis le premier rayon entre les montagnes de la Lune
      const dia=t>7&&t<10.2?dou(.02,.05,sep)*(1-dou(.075,t<8.5?.2:.3,sep)):0;if(dia>0){const s=p<0?1:-1,x=X+Math.cos(an)*s*R*1.01,y=Y+Math.sin(an)*s*R*1.01;halo(g,x,y,R*1.15,[[0,'rgba(255,255,255,1)'],[.1,'rgba(255,255,255,1)'],[.2,'rgba(255,250,235,.55)'],[.45,'rgba(255,240,210,.16)'],[1,'rgba(255,230,190,0)']],dia);g.save();g.translate(x,y);g.rotate(-.1);g.scale(1,.06);halo(g,0,0,R*1.25,[[0,'rgba(255,255,255,.5)'],[.4,'rgba(255,255,255,.18)'],[1,'rgba(255,255,255,0)']],dia*.7);g.restore()}
    }
    g.globalCompositeOperation='source-over';g.globalAlpha=1;enAlpha(g,W,H,nuit);
      const v=(p,q,rr,im)=>g.drawImage(im,p-rr,q-rr,2*rr,2*rr);
      if(vu*plein>0&&cache<1){g.globalAlpha=vu*plein*(1-cache);v(X,Y,R,I.disque);g.globalAlpha=1}
      if(nuit){logo(1-couvre,0);logo(couvre,1)}else logo(1,1);
      if(luneVue){flammes(g,lx,ly,R*RL,1-dou(.02,.07,sep));lune(g,I,lx,ly,R*RL,sep,an)}
      // aucun bord : tout s'efface en douceur avant la limite du dessin
      g.globalCompositeOperation='destination-in';g.save();const noir=Math.max(dou(1.75,2.6,tv)*(1-dou(4.2,5.2,tv)),t>7&&t<10.4?1-dou(.12,.9,sep):0),e=nuit?mix(.8,1,Math.max(noir,luneVue?dou(5.1,5.9,t)*(1-dou(10.7,11.4,t)):0)):mix(1,.68,noir); // clair : se resserre quand la scène est noire ; sombre : l'inverse
      g.translate(X,Y);g.scale(W/H*e,e);const m=g.createRadialGradient(0,0,0,0,0,H/2);[[0,1],[.62,1],[.74,.82],[.86,.38],[.95,.08],[1,0]].forEach(([p,a])=>m.addColorStop(p,`rgba(0,0,0,${a})`));g.fillStyle=m;g.fillRect(-H,-H,2*H,2*H);g.restore();
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
  }

  // ----- images : chargées une seule fois, à la première attente (ou en avance, quand la page est au repos)
  const cuire = (i, n, f, marge) => { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), m = marge ? n * (1 - 1 / marge) / 2 : 0; f(g, c); g.drawImage(i, m, m, n - 2 * m, n - 2 * m); return c; };
  // réglages de couleur faits point par point : « filter » n'existe pas dans tous les Safari
  const teinter = (i, n, f) => { const c = cuire(i, n, () => {}), g = c.getContext("2d"), d = g.getImageData(0, 0, n, n), a = d.data; for (let k = 0; k < a.length; k += 4) f(a, k); g.putImageData(d, 0, 0); return c; };
  let promesse = null;
  const images = () => promesse || (promesse = (async () => {
    const I = {}, V = BASE + "assets/", noms = { galaxie: "voyage/galaxie.webp", disque: "voyage/disque.webp", uv: "voyage/uv.webp", couronne: "voyage/couronne.webp", lune: "voyage/lune.webp", marine: "ChatGDB.png", clair: "ChatGDB-sombre.png", marinefort: "ChatGDB-petit.png", clairfort: "ChatGDB-petit-sombre.png" };
    await Promise.all(Object.entries(noms).map(([k, u]) => new Promise((ok, ko) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { I[k] = i; ok(); }; i.onerror = ko; i.src = V + u; })));
    I.lunep = teinter(I.lune, 420, (a, k) => { for (let c = 0; c < 3; c++) a[k + c] = (a[k + c] * .8 / 255 - .5) * 1.16 * 255 + 127.5; const l = (a[k] + a[k + 1] + a[k + 2]) / 3; a[k] = a[k] * .88 + l * .1605; a[k + 1] = a[k + 1] * .88 + l * .1445; a[k + 2] = a[k + 2] * .88 + l * .1125; });
    I.disquep = teinter(I.disque, 420, (a, k) => { const l = a[k] * .213 + a[k + 1] * .715 + a[k + 2] * .072; for (let c = 0; c < 3; c++) a[k + c] = (l + (a[k + c] - l) * .9) * .8; });
    // logo et son halo : dessinés d'avance. Les fichiers « grands » ont une marge (dessin sur 98/134 de la largeur) ; on la retire.
    for (const [k, m, grand] of [["marine", 1, 1], ["clair", 0, 1], ["marinefort", 1, 0], ["clairfort", 0, 0]]) { const s = I[k], n = 420, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), b = n / 1.3 * (98 / 104), w = s.naturalWidth, z = grand ? w * 98 / 134 : w; g.shadowColor = m ? "rgba(255,246,214,.75)" : "rgba(0,4,40,.9)"; g.shadowBlur = n * .065; g.drawImage(s, (w - z) / 2, (w - z) / 2, z, z, (n - b) / 2, (n - b) / 2, b, b); I[k] = c; }
    return I;
  })().catch(e => { promesse = null; throw e; }));

  // ----- une horloge pour tous les blocs affichés
  const blocs = new Set(), calme = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  let I = null, debut = 0, vu = 0, boucle = 0, finesse = 2, saute = 0, tour = 0, cout = 0, mesures = 0, fixe = false;
  const sombre = el => { for (let e = el; e; e = e.parentElement || (e.getRootNode && e.getRootNode().host)) { const c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (c && (c.length < 4 || +c[3] > .5)) return c[0] * .3 + c[1] * .59 + c[2] * .11 < 110; } return false; };
  function peindre(b, t) {
    const l = b.clientWidth; if (!l || !I) return;
    const e = Math.min(finesse, Math.max(1, window.devicePixelRatio || 1)), W = Math.round(l * e), H = Math.round(l * e / 2), c = b.toile;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    dessiner(c, I, t, .27, b.nuit, l); b.classList.add("pret");
  }
  function image(n) {
    boucle = 0; if (!blocs.size || !I) return;
    if (fixe || calme.matches) { for (const b of blocs) peindre(b, 15.1); return; }   // image fixe : le logo sur le Soleil
    boucle = requestAnimationFrame(image); vu = n;
    if (saute && ++tour % 2) return;
    const a = performance.now(); if (tour % 60 === 0) for (const b of blocs) b.nuit = sombre(b); if (!saute) tour++;
    for (const b of blocs) peindre(b, (n - debut) / 1000);
    cout += performance.now() - a;
    if (++mesures === 24) { const m = cout / mesures; mesures = cout = 0; if (m > 11 && finesse > 1) finesse = finesse > 1.5 ? 1.5 : 1; else if (m > 14 && !saute) saute = 1; else if (m > 45) fixe = true; }
  }
  const lancer = () => { if (boucle || !I || !blocs.size) return; const n = performance.now(); if (!vu || n - vu > 1500) debut = n; vu = n; boucle = requestAnimationFrame(image); };

  const style = document.createElement("style");
  style.textContent = "gdb-attente{display:block;position:relative;width:100%;max-width:380px;aspect-ratio:2/1;flex:none;pointer-events:none}gdb-attente[hidden]{display:none}gdb-attente>canvas{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;transition:opacity .35s}gdb-attente.pret>canvas{opacity:1}gdb-attente>img{position:absolute;left:50%;top:50%;width:19.2%;transform:translate(-50%,-50%);height:auto;margin:0;transition:opacity .35s}gdb-attente.pret>img{opacity:0}";
  document.head.append(style);
  class Attente extends HTMLElement {
    connectedCallback() {
      this.setAttribute("aria-hidden", "true"); const l = +this.getAttribute("largeur"); if (l) this.style.maxWidth = l + "px";
      this.nuit = sombre(this);
      if (!this.toile) { this.toile = document.createElement("canvas"); const i = document.createElement("img"); i.alt = ""; i.src = BASE + "assets/ChatGDB-petit" + (this.nuit ? "-sombre" : "") + ".png"; this.append(i, this.toile); }   // le logo seul, le temps que les images arrivent
      blocs.add(this); if (I && vu && performance.now() - vu < 1500 && !fixe && !calme.matches) peindre(this, (performance.now() - debut) / 1000);   // bloc redessiné : aucune coupure
      images().then(r => { I = r; lancer(); }, () => {});
    }
    disconnectedCallback() { blocs.delete(this); }
  }
  customElements.define("gdb-attente", Attente);
  window.GdbAttente = { precharger: () => images().then(r => { I = r; }, () => {}), dessiner, images, etat: () => ({ finesse, saute, fixe, blocs: blocs.size }) };
})();

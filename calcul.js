/* Calcul exact pour l'IA : exécute un petit programme (JavaScript, ou Python via Pyodide chargé à la demande) dans un cadre
   isolé du site (aucun accès à la page, à la session, au stockage ni au réseau), avec une limite de temps. Sert à chiffrer, déchiffrer,
   compter, convertir, calculer : tout ce où une IA se trompe si elle le fait « de tête ». */
(function () {
  "use strict";
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  const SRC_JS = `
    self.onmessage = async e => {
      const out = [];
      const fmt = v => { try { return typeof v === "string" ? v : JSON.stringify(v); } catch (_) { return String(v); } };
      const console = { log: (...a) => out.push(a.map(fmt).join(" ")), error: (...a) => out.push(a.map(fmt).join(" ")), warn: (...a) => out.push(a.map(fmt).join(" ")) };
      try {
        const AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
        const r = await new AsyncFn("console", e.data.code)(console);
        postMessage({ ok: true, out: out.join("\\n"), valeur: r === undefined ? undefined : fmt(r) });
      } catch (err) { postMessage({ ok: false, out: out.join("\\n"), erreur: String(err && err.message || err) }); }
    };`;
  const SRC_PY = `
    self.onmessage = async e => {
      try {
        if (!self.pyodide) { importScripts("${PYODIDE}pyodide.js"); self.pyodide = await loadPyodide({ indexURL: "${PYODIDE}" }); }
        let out = "";
        self.pyodide.setStdout({ batched: s => { out += s + "\\n"; } }); self.pyodide.setStderr({ batched: s => { out += s + "\\n"; } });
        const r = await self.pyodide.runPythonAsync(e.data.code);
        postMessage({ ok: true, out: out.trimEnd(), valeur: r === undefined || r === null ? undefined : String(r) });
      } catch (err) { postMessage({ ok: false, out: "", erreur: String(err && err.message || err) }); }
    };`;
  // Le programme tourne dans un cadre « sandbox » SANS l'origine du site : ni session, ni fichiers gardés, ni réseau (sauf la
  // bibliothèque Python). Un « Worker » seul ne suffit pas : il hérite de l'origine de la page, donc de ses données.
  const CADRE = `onmessage = e => {
    const url = URL.createObjectURL(new Blob([e.data.src], { type: "text/javascript" })), w = new Worker(url), port = e.ports[0];
    w.onmessage = x => port.postMessage(x.data); w.onerror = x => { x.preventDefault(); port.postMessage({ ok: false, out: "", erreur: String(x.message || "erreur") }); };
    w.postMessage({ code: e.data.code });
  };`;
  function lancer(langage, code, ms) {
    return new Promise(res => {
      const py = /^py/i.test(langage || ""), f = document.createElement("iframe"), canal = new MessageChannel(); let fini = false;
      const regle = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:" + (py ? " https://cdn.jsdelivr.net/pyodide/" : "") + "; worker-src blob:; connect-src " + (py ? "https://cdn.jsdelivr.net/pyodide/" : "'none'");
      f.setAttribute("sandbox", "allow-scripts"); f.hidden = true; f.setAttribute("aria-hidden", "true");
      f.srcdoc = '<meta http-equiv="Content-Security-Policy" content="' + regle + '"><script>' + CADRE + "<\/script>";
      const fin = r => { if (fini) return; fini = true; clearTimeout(t); canal.port1.close(); f.remove(); res(r); };
      const t = setTimeout(() => fin({ ok: false, out: "", erreur: "temps dépassé (" + Math.round(ms / 1000) + " s)" }), ms);
      canal.port1.onmessage = e => fin(e.data && typeof e.data === "object" ? e.data : { ok: false, out: "", erreur: "réponse illisible" });
      f.onload = () => f.contentWindow.postMessage({ src: py ? SRC_PY : SRC_JS, code: String(code || "").slice(0, 20000) }, "*", [canal.port2]);
      document.body.append(f);
    });
  }
  async function executer(e) {
    const code = String(e && e.code || "").trim(); if (!code) return "Aucun code reçu.";
    const py = /^py/i.test(String(e.langage || "")), r = await lancer(e.langage, code, py ? 90000 : 8000);
    const t = (r.out ? "Sortie :\n" + r.out : "") + (r.valeur !== undefined ? (r.out ? "\n" : "") + "Valeur : " + r.valeur : "");
    return (r.ok ? (t || "(exécuté, aucune sortie : affiche le résultat avec console.log ou print)") : "Erreur : " + r.erreur + (r.out ? "\nSortie avant l'erreur :\n" + r.out : "")).slice(0, 6000);
  }
  const OUTIL = { name: "executer_code", description: "Exécute un petit programme dans le navigateur pour obtenir un résultat EXACT : chiffrer ou déchiffrer un texte avec un code (César, Vigenère, Polybe, Morse…), compter, convertir, calculer des distances, des pentes, des durées, des heures. À utiliser dès qu'un calcul ou une transformation de texte doit être rigoureux : ne le fais jamais de tête. Écris le programme, affiche le résultat (console.log en JavaScript, print en Python), puis donne ce résultat et vérifie-le (par exemple en déchiffrant ce que tu as chiffré). Sans accès à la page ni aux données de la personne. Python (langage « python ») met une dizaine de secondes à démarrer la première fois.",
    input_schema: { type: "object", properties: { langage: { type: "string", enum: ["javascript", "python"], description: "javascript (rapide, par défaut) ou python (bibliothèque standard et paquets Pyodide)." }, code: { type: "string", description: "Le programme complet." } }, required: ["code"] } };
  window.GDBCalcul = { executer, OUTIL };
})();

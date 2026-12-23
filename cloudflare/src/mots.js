// Découpage d'un texte français en mots cherchables. Utilisé à la construction de la base ET à la recherche : les deux doivent rester identiques.
const VIDES = new Set("a afin ai alors au aucun aussi autre aux avec avez avoir bien bonjour car ce cela ces cet cette ceux chaque chez ci comme comment dans de depuis des dit doit donc dont du elle elles en encore entre es est et etaient etait etant ete etre eu fait faire faut fois font gdb ici il ils je jusque la le les leur leurs lors lui ma mais me meme merci mes moi mon ne nos notre nous on ont ou oui par pas peu peut peux plus pour pourquoi pourrait quand que quel quelle quelles quels qui quoi sa sans se ses si son sont sur ta te tes toi ton tous tout toute toutes tres tu un une va vers veut veux voici voila voir vos votre vous vraiment y svp stp voudrais aimerais quelqu quelque chose".split(" "));
export const norme = t => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim();
// Racine approximative : « installer », « installation », « installé » → « install »
export function racine(m) {
  if (m.length < 5 || /\d/.test(m)) return m.length > 3 ? m.replace(/[sx]$/, "") : m;
  let r = m.replace(/eaux$/, "eau").replace(/aux$/, "al").replace(/[sx]$/, "");
  for (const fin of ["issements", "issement", "ations", "ation", "ement", "euse", "eur", "ant", "ent", "ees", "ee", "er", "ez", "ir", "e"]) if (r.endsWith(fin) && r.length - fin.length >= 4) { r = r.slice(0, -fin.length); break; }
  return r.replace(/([bcdfgklmnprst])\1$/, "$1");
}
export const mots = t => norme(t).split(" ").filter(m => (m.length > 1 || /\d/.test(m)) && !VIDES.has(m)).map(racine);

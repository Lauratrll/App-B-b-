/**
 * Découpe une ligne « Source : a ; b » en références, sans le mot « Source ».
 * On ne coupe ni entre parenthèses, ni devant un « titre » seul : il se rattache
 * à l'organisme qui précède (« ameli.fr, « A » ; « B » »). Aucun mot n'est perdu.
 */
export function decouperSources(texte: string): string[] {
  const corps = texte.trim().replace(/^Sources?\s*:\s*/i, "");
  const entrees: string[] = [];
  let profondeur = 0;
  let debut = 0;
  for (let i = 0; i < corps.length; i++) {
    const c = corps[i];
    if (c === "(") profondeur++;
    else if (c === ")") profondeur = Math.max(0, profondeur - 1);
    else if (c === ";" && profondeur === 0 && !/^\s*«/.test(corps.slice(i + 1))) {
      entrees.push(corps.slice(debut, i).trim());
      debut = i + 1;
    }
  }
  entrees.push(corps.slice(debut).trim());
  // Majuscule au début, sauf devant une adresse de site (ameli.fr, mpedia.fr).
  return entrees
    .filter(Boolean)
    .map((e) => (/^[a-z0-9-]+([.][a-z0-9-]+)*[.](fr|org|com)(?![a-z])/.test(e) ? e : e.charAt(0).toUpperCase() + e.slice(1)));
}

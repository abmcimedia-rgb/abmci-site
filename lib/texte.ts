/**
 * Sépare un titre en deux : le début, puis la fin mise en valeur (italique doré).
 * Par défaut, la fin correspond aux deux derniers mots (au dernier mot pour un titre de deux mots).
 * Un champ `accent` dans le contenu permet de choisir un autre passage final.
 */
export function couperAccent(texte: string, accent?: string): { debut: string; accent: string } {
  if (accent && texte.endsWith(accent)) {
    return { debut: texte.slice(0, texte.length - accent.length), accent };
  }
  const mots = texte.trim().split(/\s+/);
  if (mots.length < 2) return { debut: "", accent: texte };
  const nombre = mots.length >= 3 ? 2 : 1;
  return { debut: `${mots.slice(0, -nombre).join(" ")} `, accent: mots.slice(-nombre).join(" ") };
}

/** Retire les guillemets français déjà présents autour d'un verset ou d'une citation. */
export function sansGuillemets(texte: string): string {
  return texte.replace(/^[«"\s ]+/, "").replace(/[»"\s ]+$/, "");
}

/** « +225 07 68 22 12 72 » → « +2250768221272 » pour un lien tel:. */
export function lienTelephone(telephone: string): string {
  return `tel:${telephone.replace(/[^\d+]/g, "")}`;
}

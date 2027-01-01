/** Adresse publique du site (variable SITE_URL), sans barre finale. */
export function urlDuSite(): string {
  return (process.env.SITE_URL ?? "https://abmci.com").replace(/\/+$/, "");
}

/**
 * Le site n'est proposé aux moteurs de recherche que si SITE_INDEXABLE vaut « true ».
 * Par défaut (préproduction, développement), il reste hors index.
 */
export function estIndexable(): boolean {
  return process.env.SITE_INDEXABLE === "true";
}

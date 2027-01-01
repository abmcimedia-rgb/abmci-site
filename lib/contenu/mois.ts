/** Fuseau de référence de l'église : le mois affiché change à minuit, heure d'Abidjan. */
export const FUSEAU = "Africa/Abidjan";

const ABREVIATIONS = ["JANV", "FÉVR", "MARS", "AVR", "MAI", "JUIN", "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"];

/** Mois courant au format « AAAA-MM », à l'heure d'Abidjan. */
export function moisCourant(maintenant: Date = new Date()): string {
  const parties = new Intl.DateTimeFormat("en-CA", { timeZone: FUSEAU, year: "numeric", month: "2-digit" }).formatToParts(
    maintenant,
  );
  const annee = parties.find((p) => p.type === "year")?.value ?? "";
  const mois = parties.find((p) => p.type === "month")?.value ?? "";
  return `${annee}-${mois}`;
}

/** Jour courant au format « AAAA-MM-JJ », à l'heure d'Abidjan. */
export function jourCourant(maintenant: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSEAU, year: "numeric", month: "2-digit", day: "2-digit" }).format(
    maintenant,
  );
}

/** Année courante à l'heure d'Abidjan. */
export function anneeCourante(maintenant: Date = new Date()): number {
  return Number(moisCourant(maintenant).slice(0, 4));
}

/** « 2027-01 » → « JANV » : le libellé du bandeau des pages de calendrier. */
export function abreviationMois(moisIso: string): string {
  const index = Number(moisIso.slice(5, 7)) - 1;
  return ABREVIATIONS[index] ?? "";
}

/**
 * Parmi les mois disponibles (« AAAA-MM »), retient le mois courant s'il existe,
 * sinon le dernier mois publié avant lui, sinon le plus ancien disponible.
 */
export function choisirMois(disponibles: string[], courant: string): string | undefined {
  const tries = [...disponibles].sort();
  const passes = tries.filter((m) => m <= courant);
  return passes.at(-1) ?? tries[0];
}

import { promises as fs } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { appliquerReglages, devotionnelDirectus, evenementsDirectus, themeMoisDirectus } from "./directus";
import { anneeCourante, choisirMois, jourCourant, moisCourant } from "./mois";
import {
  AgendaSchema,
  CollectionSchema,
  DevotionnelSchema,
  PredicationsExempleSchema,
  SiteSchema,
  ThemeAnneeSchema,
  ThemeMoisSchema,
} from "./schemas";

const DOSSIER = path.join(process.cwd(), "content");

/** Lit et valide un fichier de `content/`. En cas d'erreur, dit quel fichier et quel champ corriger. */
async function lire<S extends z.ZodType>(fichier: string, schema: S): Promise<z.infer<S>> {
  let brut: string;
  try {
    brut = await fs.readFile(path.join(DOSSIER, fichier), "utf8");
  } catch {
    throw new Error(`Contenu introuvable : content/${fichier}`);
  }
  let donnees: unknown;
  try {
    donnees = JSON.parse(brut);
  } catch (e) {
    throw new Error(`content/${fichier} n'est pas un JSON valide : ${(e as Error).message}`);
  }
  const resultat = schema.safeParse(donnees);
  if (!resultat.success) {
    const details = resultat.error.issues.map((i) => `  - ${i.path.join(".") || "(racine)"} : ${i.message}`).join("\n");
    throw new Error(`content/${fichier} contient des erreurs :\n${details}`);
  }
  return resultat.data;
}

/** Valeurs trouvées dans les noms de fichiers « prefixe-XXXX.json » (mois « AAAA-MM » ou année « AAAA »). */
async function suffixesDisponibles(prefixe: string, motif: string): Promise<string[]> {
  const fichiers = await fs.readdir(DOSSIER);
  const expression = new RegExp(`^${prefixe}-(${motif})\\.json$`);
  return fichiers.flatMap((f) => {
    const valeur = expression.exec(f)?.[1];
    return valeur ? [valeur] : [];
  });
}

/** Réglages du site : `site.json`, complété par ce qui est renseigné dans le back office. */
export const chargerSite = async () => appliquerReglages(await lire("site.json", SiteSchema));
export const chargerPredicationsExemple = () => lire("predications-exemple.json", PredicationsExempleSchema);

/**
 * Événements à venir ou en cours, du plus proche au plus lointain. Les événements passés disparaissent seuls.
 * Source : le back office ; `agenda.json` ne sert que s'il ne répond pas.
 */
export async function chargerAgenda(maintenant = new Date()) {
  const evenements = (await evenementsDirectus()) ?? (await lire("agenda.json", AgendaSchema)).evenements;
  const aujourdhui = jourCourant(maintenant);
  return evenements.filter((e) => e.fin >= aujourdhui).sort((a, b) => a.debut.localeCompare(b.debut));
}

/** Thème de l'année en cours, sinon la dernière année publiée. */
export async function chargerThemeAnnee(maintenant = new Date()) {
  const annees = await suffixesDisponibles("theme-annee", "\\d{4}");
  const annee = choisirMois(annees, String(anneeCourante(maintenant)));
  if (!annee) throw new Error("Aucun fichier content/theme-annee-AAAA.json.");
  return lire(`theme-annee-${annee}.json`, ThemeAnneeSchema);
}

/** Collection de l'année du thème affiché. */
export const chargerCollection = (annee: number) => lire(`collection-${annee}.json`, CollectionSchema);

/** Thème du mois en cours : la fiche publiée dans le back office, sinon le fichier du mois, sinon le dernier mois publié. */
export async function chargerThemeMois(maintenant = new Date()) {
  const courant = moisCourant(maintenant);
  const mois = choisirMois(await suffixesDisponibles("theme-mois", "\\d{4}-\\d{2}"), courant);
  if (!mois) throw new Error("Aucun fichier content/theme-mois-AAAA-MM.json.");
  const fichier = await lire(`theme-mois-${mois}.json`, ThemeMoisSchema);
  return (await themeMoisDirectus(courant, mois === courant ? fichier : undefined)) ?? fichier;
}

/** Dévotionnel du mois en cours : la fiche publiée dans le back office, sinon le fichier du mois, sinon le dernier mois publié. */
export async function chargerDevotionnel(maintenant = new Date()) {
  const courant = moisCourant(maintenant);
  const mois = choisirMois(await suffixesDisponibles("devotionnel", "\\d{4}-\\d{2}"), courant);
  if (!mois) throw new Error("Aucun fichier content/devotionnel-AAAA-MM.json.");
  const fichier = await lire(`devotionnel-${mois}.json`, DevotionnelSchema);
  return (await devotionnelDirectus(courant, mois === courant ? fichier : undefined)) ?? fichier;
}

export * from "./schemas";
export { abreviationMois, jourCourant, moisCourant } from "./mois";

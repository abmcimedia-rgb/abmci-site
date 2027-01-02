import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Texte biblique affiché sur le site : Louis Segond 1910 (domaine public), la version citée dans les dévotionnels.
 * Un fichier par livre dans `content/bible/lsg1910/`, numéroté de 01 (Genèse) à 66 (Apocalypse).
 */
const DOSSIER = path.join(process.cwd(), "content", "bible", "lsg1910");
export const VERSION_BIBLE = "Louis Segond 1910";

/** Au-delà, on n'affiche pas le passage : une lecture du jour reste courte. */
const VERSETS_MAXIMUM = 200;

const LIVRES = [
  "Genèse", "Exode", "Lévitique", "Nombres", "Deutéronome", "Josué", "Juges", "Ruth", "1 Samuel", "2 Samuel",
  "1 Rois", "2 Rois", "1 Chroniques", "2 Chroniques", "Esdras", "Néhémie", "Esther", "Job", "Psaumes", "Proverbes",
  "Ecclésiaste", "Cantique des Cantiques", "Ésaïe", "Jérémie", "Lamentations", "Ézéchiel", "Daniel", "Osée", "Joël",
  "Amos", "Abdias", "Jonas", "Michée", "Nahum", "Habacuc", "Sophonie", "Aggée", "Zacharie", "Malachie", "Matthieu",
  "Marc", "Luc", "Jean", "Actes des Apôtres", "Romains", "1 Corinthiens", "2 Corinthiens", "Galates", "Éphésiens",
  "Philippiens", "Colossiens", "1 Thessaloniciens", "2 Thessaloniciens", "1 Timothée", "2 Timothée", "Tite",
  "Philémon", "Hébreux", "Jacques", "1 Pierre", "2 Pierre", "1 Jean", "2 Jean", "3 Jean", "Jude", "Apocalypse",
];

/** Autres façons courantes d'écrire un livre. */
const VARIANTES: Record<string, string> = {
  psaume: "Psaumes",
  actes: "Actes des Apôtres",
  cantique: "Cantique des Cantiques",
  "cantique des cantiques": "Cantique des Cantiques",
  isaie: "Ésaïe",
  ecclesiastes: "Ecclésiaste",
};

const normaliser = (nom: string) =>
  nom
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const NUMEROS = new Map<string, number>([
  ...LIVRES.map((nom, index) => [normaliser(nom), index + 1] as const),
  ...Object.entries(VARIANTES).map(([variante, nom]) => [variante, LIVRES.indexOf(nom) + 1] as const),
]);

export type Passage = {
  /** Référence telle qu'elle est écrite dans le dévotionnel, par exemple « Proverbes 3:1-10 ». */
  reference: string;
  version: string;
  chapitres: { chapitre: number; versets: { numero: number; texte: string }[] }[];
};

// « Livre 3 », « Livre 3:9 », « Livre 3:1-10 », « Livre 3:1-4:5 », « Livre 3-4 ».
const REFERENCE = /^(.+?)\s+(\d+)(?:\s*[:.,]\s*(\d+))?(?:\s*[-–—]\s*(?:(\d+)\s*[:.,]\s*)?(\d+))?$/;

/**
 * Texte d'un passage à partir de sa référence. Renvoie `null` si la référence n'est pas comprise
 * ou ne correspond à aucun verset : le site affiche alors la référence seule, sans bouton de lecture.
 */
export async function chargerPassage(reference: string): Promise<Passage | null> {
  const lu = REFERENCE.exec(reference.trim());
  if (!lu) return null;
  const numero = NUMEROS.get(normaliser(lu[1] ?? ""));
  if (!numero) return null;

  let livre: { chapitres: string[][] };
  try {
    livre = JSON.parse(await fs.readFile(path.join(DOSSIER, `${String(numero).padStart(2, "0")}.json`), "utf8"));
  } catch {
    return null;
  }

  const chapitreDebut = Number(lu[2]);
  const versetIndique = lu[3] !== undefined;
  const fin = lu[5] !== undefined ? Number(lu[5]) : undefined;
  // Sans verset de départ, « 3-4 » désigne des chapitres entiers.
  const chapitreFin = lu[4] !== undefined ? Number(lu[4]) : versetIndique || fin === undefined ? chapitreDebut : fin;
  const versetDebut = versetIndique ? Number(lu[3]) : 1;
  const versetFin = !versetIndique ? Infinity : (fin ?? versetDebut);
  if (chapitreFin < chapitreDebut) return null;

  const chapitres: Passage["chapitres"] = [];
  let total = 0;
  for (let c = chapitreDebut; c <= chapitreFin; c++) {
    const textes = livre.chapitres[c - 1];
    if (!textes) return null;
    const premier = c === chapitreDebut ? versetDebut : 1;
    const dernier = c === chapitreFin ? Math.min(versetFin, textes.length) : textes.length;
    const versets = textes
      .map((texte, index) => ({ numero: index + 1, texte }))
      .filter((v) => v.numero >= premier && v.numero <= dernier);
    if (versets.length === 0) return null;
    total += versets.length;
    chapitres.push({ chapitre: c, versets });
  }
  if (total > VERSETS_MAXIMUM) return null;
  return { reference: reference.trim(), version: VERSION_BIBLE, chapitres };
}

import { z } from "zod";

/** Image locale (« /images/… », fichier de `public/`) ou image déposée dans le back office (« https://… »). */
const image = z.string().regex(/^(\/|https:\/\/)/, "doit commencer par « / » (fichier de public/) ou « https:// »");
const couleur = z.string().regex(/^#[0-9A-Fa-f]{6}$/, "doit être une couleur du type #1A2B3C");
/** Les fichiers préparés par le script d'import contiennent « À COMPLÉTER » tant qu'un champ reste à rédiger. */
const texte = z.string().refine((v) => !v.includes("À COMPLÉTER"), "reste à compléter");
const moisIso = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "doit être au format AAAA-MM");
const dateIso = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "doit être au format AAAA-MM-JJ");
/** Lien facultatif : `null` tant que l'information n'est pas fournie. */
const lienFacultatif = z.url().nullable();

export const SiteSchema = z.object({
  nom: z.string(),
  nomLong: z.string(),
  slogan: z.string(),
  seo: z.object({ titre: z.string(), description: z.string() }),
  lieu: z.string(),
  adresse: z.string(),
  ville: z.string(),
  pays: z.string().length(2),
  telephone: z.string(),
  email: z.email().nullable(),
  programme: z.array(z.object({ quand: z.string(), nom: z.string(), horaire: z.string() })).min(1),
  horairesStructures: z.array(
    z.object({
      jours: z.array(z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"])),
      ouverture: z.string().regex(/^\d{2}:\d{2}$/),
      fermeture: z.string().regex(/^\d{2}:\d{2}$/),
    }),
  ),
  bandeauDefilant: z.array(z.string()).min(1),
  reseaux: z.object({ youtube: lienFacultatif, facebook: lienFacultatif, instagram: lienFacultatif }),
  youtube: z.object({
    channelId: z.string(),
    handle: z.string(),
    playlistPredications: z.string().nullable(),
    // Les vidéos plus courtes (bandes-annonces, extraits) ne sont pas mises à la une.
    dureeMinimaleMinutes: z.number().min(0).default(0),
  }),
  liens: z.object({
    don: lienFacultatif,
    vision: lienFacultatif,
    ministeres: lienFacultatif,
    librairie: lienFacultatif,
    googlePlay: lienFacultatif,
  }),
  // Les autres sites de l'écosystème, mis en avant sur la page d'accueil.
  sites: z
    .array(z.object({ surtitre: z.string(), nom: z.string(), description: z.string(), libelleLien: z.string(), url: z.url() }))
    .default([]),
  motDuPasteur: z.object({
    citation: z.string(),
    accent: z.string().optional(),
    texte: z.string(),
    auteur: z.string(),
    fonction: z.string(),
    photo: image,
    altPhoto: z.string(),
    legendePhoto: z.string(),
  }),
  application: z.object({
    nom: z.string(),
    titre: z.string(),
    accent: z.string().optional(),
    texte: z.string(),
    univers: z.array(z.string()),
    mention: z.string(),
    ecrans: z.array(image).length(2),
    altEcrans: z.array(z.string()).length(2),
  }),
  don: z.object({ verset: z.string(), reference: z.string() }),
});

export const AgendaSchema = z.object({
  evenements: z.array(
    z
      .object({
        titre: z.string(),
        // Premier et dernier jour, au format AAAA-MM-JJ. Pour un seul jour, mettre la même date.
        debut: dateIso,
        fin: dateIso,
        lieu: z.string().nullable(),
        description: z.string().nullable(),
        lien: lienFacultatif,
        libelleLien: z.string().default("En savoir plus"),
        // Affiche ou logo de l'événement, facultatif.
        image: image.nullable().default(null),
      })
      .refine((e) => e.fin >= e.debut, "la date de fin précède la date de début"),
  ),
});

export const ThemeAnneeSchema = z.object({
  annee: z.number().int(),
  titre: z.string(),
  surtitre: z.string(),
  verset: z.string(),
  reference: z.string(),
  versetCourt: z.string(),
  referenceCourte: z.string(),
  versetColonnes: z.string(),
  accentColonnes: z.string().optional(),
  referenceColonnes: z.string(),
  visuel: image,
  piliers: z.array(z.object({ cle: z.string(), valeur: z.string() })),
  colonnes: z
    .array(
      z.object({
        numero: z.number().int(),
        nom: z.string(),
        sens: z.string(),
        reference: z.string(),
        couleurHaut: couleur,
        couleurBas: couleur,
      }),
    )
    .length(7),
});

export const ThemeMoisSchema = z.object({
  mois: moisIso,
  libelle: z.string(),
  titre: z.string(),
  accent: z.string().optional(),
  verset: z.string(),
  reference: z.string(),
  introduction: texte,
  citationCourte: z.string().optional(),
  banniere: image,
  altBanniere: z.string().optional(),
  illustration: image.optional(),
  couleurFond: couleur,
  couleurAccent: couleur,
  semaines: z.array(z.object({ numero: z.string(), jours: z.string(), titre: z.string() })).min(1),
});

export const DevotionnelSchema = z.object({
  mois: moisIso,
  volume: z.number().int(),
  collection: z.string(),
  titre: z.string(),
  accent: z.string().optional(),
  sousTitre: z.string(),
  auteur: z.string(),
  fonctionAuteur: texte,
  couverture: image,
  prixPoche: texte,
  lienAchat: lienFacultatif,
  mentionAchat: z.string().optional(),
  // Extrait gratuit : sept jours au plus. Les autres jours restent dans le livre.
  extrait: z
    .array(
      z.object({
        jour: z.number().int(),
        date: dateIso,
        dateAffichee: z.string(),
        titre: z.string(),
        verset: z.string(),
        reference: z.string(),
        meditation: z.array(z.string()).min(1),
        priere: z.string(),
        declaration: z.string(),
        lecture: z.string(),
      }),
    )
    .min(1)
    .max(7, "l'extrait gratuit ne doit pas dépasser sept jours"),
});

export const CollectionSchema = z.array(
  z.object({
    volume: z.number().int(),
    mois: z.string(),
    titre: z.string(),
    theme: z.string(),
    reference: z.string(),
    couverture: image,
    alt: z.string(),
  }),
);

export const PredicationsExempleSchema = z.object({
  note: z.string().optional(),
  aLaUne: z.object({ titre: z.string(), videoId: z.string(), duree: z.string().optional() }),
  precedentes: z.array(z.object({ titre: z.string(), duree: z.string().optional(), url: z.url() })),
});

export type Site = z.infer<typeof SiteSchema>;
export type ThemeAnnee = z.infer<typeof ThemeAnneeSchema>;
export type ThemeMois = z.infer<typeof ThemeMoisSchema>;
export type Devotionnel = z.infer<typeof DevotionnelSchema>;
export type Collection = z.infer<typeof CollectionSchema>;
export type PredicationsExemple = z.infer<typeof PredicationsExempleSchema>;
export type Evenement = z.infer<typeof AgendaSchema>["evenements"][number];
export type Colonne = ThemeAnnee["colonnes"][number];
export type JourDevotionnel = Devotionnel["extrait"][number];

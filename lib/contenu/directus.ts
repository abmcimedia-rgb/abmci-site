import { z } from "zod";
import {
  AgendaSchema,
  DevotionnelSchema,
  SiteSchema,
  ThemeMoisSchema,
  type Devotionnel,
  type Evenement,
  type Site,
  type ThemeMois,
} from "./schemas";

/**
 * Lecture du back office (Directus). Seuls les contenus « Publié » sont lisibles sans compte.
 * Si le back office ne répond pas ou si une fiche est incomplète, le site garde les fichiers de `content/`.
 * `DIRECTUS_URL` vide désactive la lecture.
 */
const BASE = (process.env.DIRECTUS_URL ?? "https://admin.abmci.com").replace(/\/+$/, "");

/** Nombre de jours du dévotionnel offerts en lecture : les autres restent dans le livre. */
const JOURS_OFFERTS = 7;

async function lire(chemin: string): Promise<unknown> {
  if (!BASE) return null;
  try {
    const reponse = await fetch(`${BASE}${chemin}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    if (!reponse.ok) return null;
    const corps = (await reponse.json()) as { data?: unknown };
    return corps.data ?? null;
  } catch {
    return null;
  }
}

type Fiche = Record<string, unknown>;
const estFiche = (v: unknown): v is Fiche => typeof v === "object" && v !== null && !Array.isArray(v);

/** Texte renseigné, sinon `undefined` : un champ laissé vide dans le back office ne remplace rien. */
function texte(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined;
}

/** Adresse d'une image déposée dans le back office. */
function fichier(v: unknown): string | undefined {
  const id = texte(v);
  return id ? `${BASE}/assets/${id}` : undefined;
}

function liste(v: unknown): Fiche[] | undefined {
  return Array.isArray(v) && v.length > 0 ? v.filter(estFiche) : undefined;
}

/** Retire les champs absents pour ne remplacer que ce qui est renseigné. */
function renseignes<T extends Fiche>(objet: T): Partial<T> {
  return Object.fromEntries(Object.entries(objet).filter(([, v]) => v !== undefined)) as Partial<T>;
}

function valider<S extends z.ZodType>(schema: S, donnees: unknown, origine: string): z.infer<S> | null {
  const resultat = schema.safeParse(donnees);
  if (resultat.success) return resultat.data;
  const details = resultat.error.issues.map((i) => `${i.path.join(".") || "(racine)"} : ${i.message}`).join(" ; ");
  console.warn(`Back office, ${origine} ignoré : ${details}`);
  return null;
}

const publies = "filter[status][_eq]=publie";

/** Événements publiés, ou `null` si le back office ne répond pas. */
export async function evenementsDirectus(): Promise<Evenement[] | null> {
  const donnees = await lire(`/items/evenements?${publies}&limit=-1`);
  if (!Array.isArray(donnees)) return null;
  const schema = AgendaSchema.shape.evenements.element;
  return donnees.filter(estFiche).flatMap((e) => {
    const evenement = valider(
      schema,
      {
        titre: e.titre,
        debut: e.date_debut,
        fin: e.date_fin,
        lieu: texte(e.lieu) ?? null,
        description: texte(e.description) ?? null,
        lien: texte(e.lien) ?? null,
        image: fichier(e.image) ?? null,
        ...renseignes({ libelleLien: texte(e.libelle_lien) }),
      },
      `événement « ${String(e.titre)} »`,
    );
    return evenement ? [evenement] : [];
  });
}

/** Réglages du site : chaque champ renseigné dans le back office remplace celui de `site.json`. */
export async function appliquerReglages(site: Site): Promise<Site> {
  const r = await lire("/items/reglages");
  if (!estFiche(r)) return site;

  const sites = liste(r.sites)?.map((s) => ({
    surtitre: s.surtitre,
    nom: s.nom,
    description: s.description,
    libelleLien: s.libelle_lien,
    url: s.url,
  }));
  const bandeau = Array.isArray(r.bandeau_defilant) && r.bandeau_defilant.length > 0 ? r.bandeau_defilant : undefined;

  const fusion = {
    ...site,
    ...renseignes({
      lieu: texte(r.lieu),
      adresse: texte(r.adresse),
      telephone: texte(r.telephone),
      email: texte(r.email),
      programme: liste(r.programme),
      bandeauDefilant: bandeau,
      sites,
    }),
    reseaux: {
      ...site.reseaux,
      ...renseignes({
        youtube: texte(r.reseau_youtube),
        facebook: texte(r.reseau_facebook),
        instagram: texte(r.reseau_instagram),
      }),
    },
    liens: {
      ...site.liens,
      ...renseignes({
        don: texte(r.lien_don),
        vision: texte(r.lien_vision),
        ministeres: texte(r.lien_ministeres),
        librairie: texte(r.lien_librairie),
        googlePlay: texte(r.lien_google_play),
      }),
    },
    motDuPasteur: {
      ...site.motDuPasteur,
      ...renseignes({
        citation: texte(r.mot_citation),
        accent: texte(r.mot_accent),
        texte: texte(r.mot_texte),
        auteur: texte(r.mot_auteur),
        fonction: texte(r.mot_fonction),
        photo: fichier(r.mot_photo),
        altPhoto: texte(r.mot_alt_photo),
        legendePhoto: texte(r.mot_legende_photo),
      }),
    },
  };
  return valider(SiteSchema, fusion, "réglages") ?? site;
}

async function ficheDuMois(collection: string, mois: string): Promise<Fiche | null> {
  const donnees = await lire(`/items/${collection}?${publies}&filter[mois][_eq]=${mois}&limit=1`);
  return Array.isArray(donnees) && estFiche(donnees[0]) ? donnees[0] : null;
}

/**
 * Thème publié pour ce mois dans le back office. `base` est le fichier du même mois, s'il existe :
 * il complète les champs laissés vides (image, couleurs).
 */
export async function themeMoisDirectus(mois: string, base?: ThemeMois): Promise<ThemeMois | null> {
  const t = await ficheDuMois("themes_mois", mois);
  if (!t) return null;
  return valider(
    ThemeMoisSchema,
    {
      ...base,
      mois,
      ...renseignes({
        libelle: texte(t.libelle),
        titre: texte(t.titre),
        accent: texte(t.accent),
        verset: texte(t.verset),
        reference: texte(t.reference),
        introduction: texte(t.introduction),
        citationCourte: texte(t.citation_courte),
        banniere: fichier(t.banniere),
        altBanniere: texte(t.alt_banniere),
        illustration: fichier(t.illustration),
        couleurFond: texte(t.couleur_fond),
        couleurAccent: texte(t.couleur_accent),
        semaines: liste(t.semaines),
      }),
    },
    `thème du mois ${mois}`,
  );
}

/** Dévotionnel publié pour ce mois. L'extrait est limité aux jours 1 à 7, quoi que contienne la fiche. */
export async function devotionnelDirectus(mois: string, base?: Devotionnel): Promise<Devotionnel | null> {
  const d = await ficheDuMois("devotionnels", mois);
  if (!d) return null;

  const extrait = liste(d.extrait)
    ?.filter((j) => typeof j.jour === "number" && j.jour >= 1 && j.jour <= JOURS_OFFERTS)
    .sort((a, b) => (a.jour as number) - (b.jour as number))
    .slice(0, JOURS_OFFERTS)
    .map((j) => ({
      jour: j.jour,
      date: j.date,
      dateAffichee: j.date_affichee,
      titre: j.titre,
      verset: j.verset,
      reference: j.reference,
      meditation: (texte(j.meditation) ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      priere: j.priere,
      declaration: j.declaration,
      lecture: j.lecture,
    }));

  return valider(
    DevotionnelSchema,
    {
      ...base,
      mois,
      ...renseignes({
        volume: typeof d.volume === "number" ? d.volume : undefined,
        collection: texte(d.collection),
        titre: texte(d.titre),
        accent: texte(d.accent),
        sousTitre: texte(d.sous_titre),
        auteur: texte(d.auteur),
        fonctionAuteur: texte(d.fonction_auteur),
        couverture: fichier(d.couverture),
        prixPoche: texte(d.prix_poche),
        lienAchat: texte(d.lien_achat),
        mentionAchat: texte(d.mention_achat),
        extrait: extrait && extrait.length > 0 ? extrait : undefined,
      }),
    },
    `dévotionnel du mois ${mois}`,
  );
}

/**
 * Enregistre une fiche du formulaire « Je suis nouveau ». Le back office n'accepte que la création :
 * ces fiches ne sont lisibles que par l'équipe connectée.
 */
export async function enregistrerNouveau(fiche: Record<string, string | null>): Promise<boolean> {
  if (!BASE) return false;
  try {
    const reponse = await fetch(`${BASE}/items/nouveaux`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fiche),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return reponse.ok;
  } catch {
    return false;
  }
}

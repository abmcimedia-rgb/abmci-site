import { chargerPredicationsExemple, type Site } from "./contenu";

/** Le flux est relu au plus toutes les 15 minutes. */
const REVALIDATION = 900;
const DELAI_MS = 8000;
/** Nombre d'entrées du flux examinées pour en retenir quatre. */
const CANDIDATS = 8;

export type VideoALaUne = {
  titre: string;
  videoId: string;
  url: string;
  miniature: string;
  /** Absente quand YouTube ne la communique pas. */
  duree?: string;
  /** Date de mise en ligne (ISO), absente pour le contenu de repli. */
  publieLe?: string;
  enDirect: boolean;
};

export type VideoPrecedente = { titre: string; url: string; duree?: string };

export type Predications = {
  /** « flux » : données en direct de YouTube ; « exemple » : contenu de repli. */
  source: "flux" | "exemple";
  /** Nom de la chaîne tel que YouTube l'affiche. */
  chaine: string;
  aLaUne: VideoALaUne;
  precedentes: VideoPrecedente[];
};

type Entree = { videoId: string; titre: string; publieLe: string };
type Details = { aVenir: boolean; enDirect: boolean; secondes?: number };

const nomParDefaut = (youtube: Site["youtube"]) => youtube.handle.replace(/^@/, "");
const urlVideo = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function decoderXml(texte: string): string {
  return texte
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/**
 * Titre prêt à afficher : sans caractères invisibles, sans la mention « @chaîne - » placée en tête
 * par la chaîne, et avec des espaces simples.
 */
export function nettoyerTitre(titre: string): string {
  return titre
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "")
    .replace(/^\s*@[\w.-]+\s*[-–—:]?\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Nom de la chaîne, lu dans le flux. */
export function lireNomChaine(xml: string): string | undefined {
  const nom = /<author>\s*<name>([^<]+)<\/name>/.exec(xml)?.[1];
  return nom ? decoderXml(nom).trim() : undefined;
}

/** Extrait les vidéos du flux Atom, en écartant les Shorts (ce ne sont pas des prédications). */
export function lireFlux(xml: string): Entree[] {
  const entrees: Entree[] = [];
  for (const bloc of xml.split("<entry>").slice(1)) {
    const videoId = /<yt:videoId>([^<]+)<\/yt:videoId>/.exec(bloc)?.[1];
    const titre = /<title>([^<]*)<\/title>/.exec(bloc)?.[1];
    const publieLe = /<published>([^<]+)<\/published>/.exec(bloc)?.[1];
    const lien = /<link rel="alternate" href="([^"]+)"/.exec(bloc)?.[1] ?? "";
    if (!videoId || !titre || !publieLe || lien.includes("/shorts/")) continue;
    entrees.push({ videoId, titre: nettoyerTitre(decoderXml(titre)), publieLe });
  }
  return entrees;
}

/** 14460 → « 4 h 01 » ; 3060 → « 51 min ». */
export function formaterDuree(secondes: number): string {
  const minutes = Math.max(1, Math.round(secondes / 60));
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
}

/**
 * Le flux ne dit ni la durée ni si une diffusion est seulement programmée :
 * on le lit sur la page de la vidéo. En cas d'échec, la vidéo est gardée, sans durée.
 */
async function lireDetails(videoId: string): Promise<Details> {
  try {
    const reponse = await fetch(urlVideo(videoId), {
      headers: {
        "Accept-Language": "fr",
        Cookie: "SOCS=CAI; CONSENT=YES+1",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36",
      },
      next: { revalidate: REVALIDATION },
      signal: AbortSignal.timeout(DELAI_MS),
    });
    if (!reponse.ok) return { aVenir: false, enDirect: false };
    const html = await reponse.text();
    const secondes = Number(/"lengthSeconds":"(\d+)"/.exec(html)?.[1] ?? 0);
    return {
      aVenir: html.includes('"isUpcoming":true'),
      enDirect: html.includes('"isLiveNow":true'),
      secondes: secondes > 0 ? secondes : undefined,
    };
  } catch {
    return { aVenir: false, enDirect: false };
  }
}

/** Miniature haute définition si elle existe, sinon la miniature standard. */
async function choisirMiniature(videoId: string): Promise<string> {
  const haute = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  try {
    const reponse = await fetch(haute, {
      method: "HEAD",
      next: { revalidate: REVALIDATION },
      signal: AbortSignal.timeout(DELAI_MS),
    });
    if (reponse.ok) return haute;
  } catch {
    // On retombe sur la miniature standard.
  }
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

async function depuisFlux(youtube: Site["youtube"]): Promise<Predications> {
  const parametre = youtube.playlistPredications
    ? `playlist_id=${encodeURIComponent(youtube.playlistPredications)}`
    : `channel_id=${encodeURIComponent(youtube.channelId)}`;
  const reponse = await fetch(`https://www.youtube.com/feeds/videos.xml?${parametre}`, {
    next: { revalidate: REVALIDATION },
    signal: AbortSignal.timeout(DELAI_MS),
  });
  if (!reponse.ok) throw new Error(`Flux YouTube indisponible (${reponse.status})`);

  const xml = await reponse.text();
  const candidats = lireFlux(xml).slice(0, CANDIDATS);
  const dureeMinimale = youtube.dureeMinimaleMinutes * 60;
  const details = await Promise.all(candidats.map((c) => lireDetails(c.videoId)));
  const videos = candidats
    .map((entree, i) => ({ ...entree, ...(details[i] ?? { aVenir: false, enDirect: false }) }))
    .filter((v) => !v.aVenir)
    // Une durée inconnue ne suffit pas à écarter une vidéo ; un direct en cours non plus.
    .filter((v) => v.enDirect || v.secondes === undefined || v.secondes >= dureeMinimale)
    .slice(0, 4);

  const premiere = videos[0];
  if (!premiere) throw new Error("Le flux YouTube ne contient aucune vidéo diffusée.");

  return {
    source: "flux",
    chaine: lireNomChaine(xml) ?? nomParDefaut(youtube),
    aLaUne: {
      titre: premiere.titre,
      videoId: premiere.videoId,
      url: urlVideo(premiere.videoId),
      miniature: await choisirMiniature(premiere.videoId),
      duree: premiere.secondes && !premiere.enDirect ? formaterDuree(premiere.secondes) : undefined,
      publieLe: premiere.publieLe,
      enDirect: premiere.enDirect,
    },
    precedentes: videos.slice(1).map((v) => ({
      titre: v.titre,
      url: urlVideo(v.videoId),
      duree: v.secondes ? formaterDuree(v.secondes) : undefined,
    })),
  };
}

async function depuisExemple(youtube: Site["youtube"]): Promise<Predications> {
  const exemple = await chargerPredicationsExemple();
  return {
    source: "exemple",
    chaine: nomParDefaut(youtube),
    aLaUne: {
      titre: exemple.aLaUne.titre,
      videoId: exemple.aLaUne.videoId,
      url: urlVideo(exemple.aLaUne.videoId),
      miniature: `https://i.ytimg.com/vi/${exemple.aLaUne.videoId}/hqdefault.jpg`,
      duree: exemple.aLaUne.duree,
      enDirect: false,
    },
    precedentes: exemple.precedentes,
  };
}

/** Dernières vidéos de la chaîne (ou de la playlist des prédications), avec repli sur le contenu d'exemple. */
export async function chargerPredications(youtube: Site["youtube"]): Promise<Predications> {
  try {
    return await depuisFlux(youtube);
  } catch (erreur) {
    console.warn(`[youtube] ${(erreur as Error).message} — affichage du contenu de repli.`);
    return depuisExemple(youtube);
  }
}

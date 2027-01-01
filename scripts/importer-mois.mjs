#!/usr/bin/env node
/**
 * Prépare les deux fichiers d'un nouveau mois à partir du kit des dévotionnels :
 *   content/devotionnel-AAAA-MM.json  et  content/theme-mois-AAAA-MM.json
 *
 * Usage :
 *   node scripts/importer-mois.mjs "<chemin>/contenu/02_fevrier.json" [--banniere "<image grand écran>"] [--sortie <dossier>]
 *
 * Seuls les jours 1 à 7 sont repris : c'est l'extrait gratuit. Le texte de l'auteur n'est pas modifié.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const ROMAINS = ["I", "II", "III", "IV", "V", "VI"];
const JOURS_EXTRAIT = 7;
const A_COMPLETER = "À COMPLÉTER";

const sansAccents = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const sansGuillemets = (s) => s.replace(/^[«"\s\u00a0\u202f]+/, "").replace(/[»"\s\u00a0\u202f]+$/, "");
const enTexte = (v) => (Array.isArray(v) ? v.join(" ") : v);

function lireArguments(argv) {
  const options = {};
  const libres = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) options[a.slice(2)] = argv[++i];
    else libres.push(a);
  }
  return { source: libres[0], ...options };
}

/** Dernier fichier « prefixe-AAAA-MM.json » déjà présent : il sert de modèle pour les champs stables. */
async function dernierFichier(dossier, prefixe) {
  const noms = (await fs.readdir(dossier)).filter((f) => new RegExp(`^${prefixe}-\\d{4}-\\d{2}\\.json$`).test(f)).sort();
  const nom = noms.at(-1);
  return nom ? JSON.parse(await fs.readFile(path.join(dossier, nom), "utf8")) : null;
}

async function principal() {
  const { source, banniere, sortie } = lireArguments(process.argv.slice(2));
  if (!source) {
    console.error('Usage : node scripts/importer-mois.mjs "<kit>/contenu/NN_mois.json" [--banniere "<image>"] [--sortie <dossier>]');
    process.exit(1);
  }
  const contenu = path.join(RACINE, "content");
  const destination = sortie ? path.resolve(sortie) : contenu;
  const kit = JSON.parse(await fs.readFile(source, "utf8"));

  const indexMois = MOIS.findIndex((m) => sansAccents(m) === sansAccents(kit.meta.mois));
  if (indexMois < 0) throw new Error(`Mois inconnu dans le kit : « ${kit.meta.mois} »`);
  const mm = String(indexMois + 1).padStart(2, "0");
  const moisIso = `${kit.meta.annee}-${mm}`;
  const volume = String(kit.meta.volume).padStart(2, "0");
  const jours = kit.a6.jours;

  const modeleDevotionnel = await dernierFichier(contenu, "devotionnel");
  const modeleTheme = await dernierFichier(contenu, "theme-mois");

  const devotionnel = {
    mois: moisIso,
    volume: kit.meta.volume,
    collection: kit.meta.collection,
    titre: kit.meta.titre,
    sousTitre: kit.meta.sous_titre,
    auteur: kit.meta.auteur,
    fonctionAuteur: modeleDevotionnel?.fonctionAuteur ?? A_COMPLETER,
    couverture: `/images/devotionnels/vol${volume}.jpg`,
    prixPoche: modeleDevotionnel?.prixPoche ?? A_COMPLETER,
    lienAchat: modeleDevotionnel?.lienAchat ?? null,
    mentionAchat: `Les ${jours.length} jours sont dans le livre · édition de poche à l’église, broché sur Amazon`,
    extrait: jours.slice(0, JOURS_EXTRAIT).map((j) => ({
      jour: j.n,
      date: `${moisIso}-${String(j.n).padStart(2, "0")}`,
      dateAffichee: `${majuscule(j.date)} · Jour ${j.n}`,
      titre: j.titre,
      verset: j.verset,
      reference: j.ref,
      meditation: Array.isArray(j.meditation) ? j.meditation : [j.meditation],
      priere: enTexte(j.priere),
      declaration: enTexte(j.declaration),
      lecture: j.lecture,
    })),
  };

  const theme = {
    mois: moisIso,
    libelle: `${majuscule(MOIS[indexMois])} ${kit.meta.annee}`,
    titre: kit.meta.theme,
    verset: sansGuillemets(kit.a6.theme.verset),
    reference: kit.a6.theme.ref,
    introduction: A_COMPLETER,
    banniere: `/images/themes/${moisIso}-banniere.jpg`,
    couleurFond: modeleTheme?.couleurFond ?? "#102A17",
    couleurAccent: modeleTheme?.couleurAccent ?? "#E9C877",
    semaines: kit.semaines.map((s, i) => ({
      numero: ROMAINS[i] ?? String(i + 1),
      jours: `Jours ${s.debut} à ${s.fin}`,
      titre: s.theme,
    })),
  };

  await fs.mkdir(destination, { recursive: true });
  const ecrire = async (nom, donnees) => {
    const chemin = path.join(destination, nom);
    await fs.writeFile(chemin, `${JSON.stringify(donnees, null, 2)}\n`, "utf8");
    console.log(`  écrit : ${path.relative(RACINE, chemin)}`);
  };
  await ecrire(`devotionnel-${moisIso}.json`, devotionnel);
  await ecrire(`theme-mois-${moisIso}.json`, theme);

  if (banniere) {
    // La bannière occupe toute la largeur de l'écran : 2560 px de large suffisent.
    const { default: sharp } = await import("sharp");
    const dossierImages = path.join(RACINE, "public", "images", "themes");
    await fs.mkdir(dossierImages, { recursive: true });
    const cible = path.join(dossierImages, `${moisIso}-banniere.jpg`);
    await sharp(banniere).resize({ width: 2560, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(cible);
    console.log(`  écrit : ${path.relative(RACINE, cible)}`);
  }

  console.log(`\nMois ${moisIso} préparé (${devotionnel.extrait.length} jours d'extrait sur ${jours.length}). Reste à faire à la main :`);
  console.log(`  1. theme-mois-${moisIso}.json : rédiger « introduction » (une ou deux phrases) et ajuster « couleurFond » / « couleurAccent ».`);
  if (!banniere) console.log(`  2. Déposer la bannière du mois dans public/images/themes/${moisIso}-banniere.jpg (ou relancer avec --banniere).`);
  console.log("  Puis lancer « npm run build » : toute information manquante est signalée avec le nom du fichier et du champ.");
}

principal().catch((erreur) => {
  console.error(`Échec : ${erreur.message}`);
  process.exit(1);
});

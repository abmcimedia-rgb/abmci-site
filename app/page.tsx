import { PiedDePage } from "@/components/layout/PiedDePage";
import { Agenda } from "@/components/sections/Agenda";
import { ALaUne } from "@/components/sections/ALaUne";
import { AllianceConnect } from "@/components/sections/AllianceConnect";
import { BandeauDefilant } from "@/components/sections/BandeauDefilant";
import { Collection } from "@/components/sections/Collection";
import { Devotionnel } from "@/components/sections/Devotionnel";
import { MotDuPasteur } from "@/components/sections/MotDuPasteur";
import { NosSites } from "@/components/sections/NosSites";
import { Ouverture } from "@/components/sections/Ouverture";
import { RendezVous } from "@/components/sections/RendezVous";
import { SeptColonnes } from "@/components/sections/SeptColonnes";
import { Soutenir } from "@/components/sections/Soutenir";
import { ThemeDuMois } from "@/components/sections/ThemeDuMois";
import { chargerPassage } from "@/lib/bible";
import {
  abreviationMois,
  chargerAgenda,
  chargerCollection,
  chargerDevotionnel,
  chargerSite,
  chargerThemeAnnee,
  chargerThemeMois,
  jourCourant,
  type Site,
} from "@/lib/contenu";
import { urlDuSite } from "@/lib/site";
import { chargerPredications } from "@/lib/youtube";

// La page est régénérée au plus toutes les 15 minutes : nouvelles vidéos et changement de mois.
export const revalidate = 900;

/** Données structurées « Church » pour les moteurs de recherche. */
function donneesStructurees(site: Site, visuel: string) {
  const base = urlDuSite();
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.nomLong,
    alternateName: site.nom,
    slogan: site.slogan,
    url: `${base}/`,
    logo: `${base}/images/logo-abmci.png`,
    image: `${base}${visuel}`,
    telephone: site.telephone,
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.lieu}, ${site.adresse}`,
      addressLocality: site.ville,
      addressCountry: site.pays,
    },
    openingHoursSpecification: site.horairesStructures.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.jours,
      opens: h.ouverture,
      closes: h.fermeture,
    })),
    sameAs: Object.values(site.reseaux).filter((lien) => lien !== null),
  };
}

export default async function Accueil() {
  const [site, themeAnnee, themeMois, devotionnel, agenda] = await Promise.all([
    chargerSite(),
    chargerThemeAnnee(),
    chargerThemeMois(),
    chargerDevotionnel(),
    chargerAgenda(),
  ]);
  const [collection, predications, lectures] = await Promise.all([
    chargerCollection(themeAnnee.annee),
    chargerPredications(site.youtube),
    Promise.all(devotionnel.extrait.map((jour) => chargerPassage(jour.lecture))),
  ]);

  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(donneesStructurees(site, themeAnnee.visuel)).replace(/</g, "\\u003c"),
        }}
      />
      <Ouverture site={site} theme={themeAnnee} avecAgenda={agenda.length > 0} />
      <main>
        <BandeauDefilant elements={site.bandeauDefilant} />
        <ALaUne predications={predications} />
        <RendezVous site={site} />
        <Agenda evenements={agenda} />
        <MotDuPasteur mot={site.motDuPasteur} />
        <SeptColonnes theme={themeAnnee} />
        <ThemeDuMois theme={themeMois} />
        <Devotionnel devotionnel={devotionnel} abreviation={abreviationMois(devotionnel.mois)} lectures={lectures} aujourdhui={jourCourant()} />
        <Collection volumes={collection} nom={devotionnel.collection} volumeCourant={devotionnel.volume} />
        <AllianceConnect application={site.application} googlePlay={site.liens.googlePlay} />
        <NosSites sites={site.sites} />
        <Soutenir don={site.don} lien={site.liens.don} />
      </main>
      <PiedDePage site={site} annee={themeAnnee.annee} />
    </div>
  );
}

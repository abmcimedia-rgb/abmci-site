import { PiedDePage } from "@/components/layout/PiedDePage";
import { ALaUne } from "@/components/sections/ALaUne";
import { AllianceConnect } from "@/components/sections/AllianceConnect";
import { BandeauDefilant } from "@/components/sections/BandeauDefilant";
import { Collection } from "@/components/sections/Collection";
import { Devotionnel } from "@/components/sections/Devotionnel";
import { MotDuPasteur } from "@/components/sections/MotDuPasteur";
import { Ouverture } from "@/components/sections/Ouverture";
import { RendezVous } from "@/components/sections/RendezVous";
import { SeptColonnes } from "@/components/sections/SeptColonnes";
import { Soutenir } from "@/components/sections/Soutenir";
import { ThemeDuMois } from "@/components/sections/ThemeDuMois";
import {
  abreviationMois,
  chargerCollection,
  chargerDevotionnel,
  chargerSite,
  chargerThemeAnnee,
  chargerThemeMois,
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
  const [site, themeAnnee, themeMois, devotionnel] = await Promise.all([
    chargerSite(),
    chargerThemeAnnee(),
    chargerThemeMois(),
    chargerDevotionnel(),
  ]);
  const [collection, predications] = await Promise.all([
    chargerCollection(themeAnnee.annee),
    chargerPredications(site.youtube),
  ]);

  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(donneesStructurees(site, themeAnnee.visuel)).replace(/</g, "\\u003c"),
        }}
      />
      <Ouverture site={site} theme={themeAnnee} />
      <main>
        <BandeauDefilant elements={site.bandeauDefilant} />
        <ALaUne predications={predications} />
        <RendezVous site={site} />
        <MotDuPasteur mot={site.motDuPasteur} />
        <SeptColonnes theme={themeAnnee} />
        <ThemeDuMois theme={themeMois} />
        <Devotionnel devotionnel={devotionnel} abreviation={abreviationMois(devotionnel.mois)} />
        <Collection volumes={collection} nom={devotionnel.collection} volumeCourant={devotionnel.volume} />
        <AllianceConnect application={site.application} googlePlay={site.liens.googlePlay} />
        <Soutenir don={site.don} lien={site.liens.don} />
      </main>
      <PiedDePage site={site} annee={themeAnnee.annee} />
    </div>
  );
}

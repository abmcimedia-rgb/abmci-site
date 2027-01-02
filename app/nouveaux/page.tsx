import type { Metadata } from "next";
import { EnTete } from "@/components/layout/EnTete";
import { PiedDePage } from "@/components/layout/PiedDePage";
import { Lisere, Surtitre } from "@/components/ui";
import { chargerAgenda, chargerSite, chargerThemeAnnee } from "@/lib/contenu";
import { lienTelephone } from "@/lib/texte";
import { Formulaire } from "./Formulaire";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Vous êtes nouveau ? · Églises ABMCI",
  description:
    "Vous cherchez une maison où grandir et une famille pour connaître Christ ? Laissez-nous vos coordonnées : l’équipe d’accueil des Églises ABMCI prendra contact avec vous.",
  alternates: { canonical: "/nouveaux" },
};

export default async function Nouveaux() {
  const [site, themeAnnee, agenda] = await Promise.all([chargerSite(), chargerThemeAnnee(), chargerAgenda()]);

  return (
    <div className="w-full overflow-x-hidden">
      <EnTete site={site} avecAgenda={agenda.length > 0} base="/" />
      <main className="mx-auto flex max-w-contenu flex-col gap-14 px-6 pb-[120px] pt-[72px]">
        <div className="flex max-w-[820px] flex-col gap-6">
          <Surtitre>Bienvenue</Surtitre>
          <h1 className="font-serif text-[clamp(56px,8vw,120px)] leading-[.95]">
            Vous êtes <span className="italic text-or">nouveau ?</span>
          </h1>
          <p className="font-serif text-[clamp(22px,2.4vw,30px)] italic leading-[1.4]">
            Si vous cherchez une maison où grandir et une famille pour connaître Christ en profondeur, vous êtes au bon
            endroit.
          </p>
          <p className="max-w-[680px] text-[17px] leading-[1.75] text-secondaire">
            Laissez-nous vos coordonnées avec le formulaire ci-dessous : nous prendrons contact avec vous pour faire
            connaissance, vous accueillir et prier avec vous.
          </p>
          <p className="text-[13px] font-extrabold uppercase tracking-[.16em] text-or-clair">
            {site.motDuPasteur.auteur} · {site.motDuPasteur.fonction}
          </p>
        </div>

        <div className="flex flex-wrap items-start gap-8">
          <div className="min-w-0 flex-[3_1_520px]">
            <Formulaire />
          </div>
          <aside className="flex flex-[1_1_280px] flex-col gap-8">
            <div className="flex flex-col gap-3 rounded-[24px] border border-filet p-7">
              <h2 className="font-serif text-[30px] leading-[1.1]">Parler à un conseiller</h2>
              <p className="text-[15.5px] leading-[1.65] text-secondaire">
                Vous préférez parler directement à un conseiller ou à un pasteur ? Appelez-nous.
              </p>
              <a
                href={lienTelephone(site.telephone)}
                className="inline-flex min-h-11 items-center font-serif text-[28px] text-or-clair underline-offset-4 hover:underline"
              >
                {site.telephone}
              </a>
            </div>
            <div className="flex flex-col gap-3 rounded-[24px] border border-filet p-7">
              <h2 className="font-serif text-[30px] leading-[1.1]">Venir nous voir</h2>
              <p className="text-[15.5px] leading-[1.65] text-secondaire">
                {site.lieu}
                <br />
                {site.adresse}
              </p>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                {site.programme.map((rendezVous) => (
                  <li key={`${rendezVous.quand}-${rendezVous.nom}`} className="flex flex-col">
                    <span className="font-bold">{rendezVous.nom}</span>
                    <span className="text-secondaire">
                      {rendezVous.quand}, {rendezVous.horaire}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <Lisere />
      <PiedDePage site={site} annee={themeAnnee.annee} />
    </div>
  );
}

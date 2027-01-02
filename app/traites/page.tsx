import type { Metadata } from "next";
import Image from "next/image";
import { PageInterieure } from "@/components/layout/PageInterieure";
import { BoutonOr, Surtitre, TexteAccent } from "@/components/ui";
import { AUTEUR_TRAITES, MENTION_TRAITES, TRAITES, fichierPdf, imagePage } from "@/lib/traites";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Traités d’évangélisation · Églises ABMCI",
  description:
    "Trois traités d’évangélisation du Pasteur Alexandre Amazou, à lire en ligne gratuitement ou à télécharger pour les partager.",
  alternates: { canonical: "/traites" },
};

export default function Traites() {
  return (
    <PageInterieure actuelle="/traites">
      <header className="flex max-w-[900px] flex-col gap-6">
        <Surtitre>Lecture gratuite · Téléchargement libre</Surtitre>
        <h1 className="font-serif text-[clamp(52px,7.4vw,112px)] leading-[.95]">
          Traités <span className="italic text-or">d’évangélisation</span>
        </h1>
        <p className="font-serif text-[clamp(22px,2.4vw,30px)] italic leading-[1.4]">
          Trois messages courts du {AUTEUR_TRAITES}, à lire en quelques minutes et à partager autour de vous.
        </p>
        <p className="max-w-[720px] text-[17px] leading-[1.75] text-secondaire">
          Lisez-les ici, sur votre téléphone ou votre ordinateur, ou téléchargez-les pour les imprimer et les offrir.
          Ces traités sont gratuits et ne peuvent pas être vendus.
        </p>
      </header>

      <ul className="m-0 flex list-none flex-col gap-6 p-0">
        {TRAITES.map((traite) => (
          <li key={traite.slug} className="flex flex-wrap items-center gap-x-12 gap-y-7 rounded-[28px] border border-filet p-6 sm:p-9">
            <a href={`/traites/${traite.slug}`} className="mx-auto block w-full max-w-[240px] shrink-0" tabIndex={-1} aria-hidden="true">
              <Image
                src={imagePage(traite, 1)}
                alt=""
                width={1200}
                height={1699}
                sizes="240px"
                className="h-auto w-full rounded-[10px] shadow-[0_24px_60px_rgb(0_0_0/.55)]"
              />
            </a>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
              <h2 className="font-serif text-[clamp(34px,4vw,52px)] leading-[1.04]">
                <TexteAccent texte={traite.titre} accent={traite.accent} />
              </h2>
              <p className="max-w-[620px] text-[17px] leading-[1.7]">{traite.resume}</p>
              <p className="text-[14.5px] leading-[1.6] text-secondaire">{traite.repere}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <BoutonOr href={`/traites/${traite.slug}`} className="px-7 py-[15px] text-[15px]">
                  Lire en ligne
                </BoutonOr>
                <a
                  href={fichierPdf(traite)}
                  download
                  className="inline-flex min-h-11 items-center font-bold text-or-clair underline-offset-4 hover:underline"
                >
                  Télécharger le PDF
                  <span className="pl-2 font-normal text-secondaire">
                    · {traite.pages} pages · {traite.poids}
                  </span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="text-[13.5px] text-secondaire">{MENTION_TRAITES}</p>
    </PageInterieure>
  );
}

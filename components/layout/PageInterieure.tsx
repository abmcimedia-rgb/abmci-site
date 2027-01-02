import type { ReactNode } from "react";
import { Lisere } from "@/components/ui";
import { chargerAgenda, chargerSite, chargerThemeAnnee } from "@/lib/contenu";
import { EnTete } from "./EnTete";
import { PiedDePage } from "./PiedDePage";

const PAGES = [
  { href: "/vision", libelle: "Notre vision" },
  { href: "/ministeres", libelle: "Les Ministères d’Alliance" },
  { href: "/traites", libelle: "Traités d’évangélisation" },
];

/** Gabarit des pages de l'Église : en-tête, passerelle entre les trois pages, contenu, pied de page. */
export async function PageInterieure({ actuelle, children }: { actuelle: string; children: ReactNode }) {
  const [site, themeAnnee, agenda] = await Promise.all([chargerSite(), chargerThemeAnnee(), chargerAgenda()]);
  return (
    <div id="top" className="w-full overflow-x-hidden">
      <EnTete site={site} avecAgenda={agenda.length > 0} base="/" />
      <nav aria-label="Pages de l’Église" className="mx-auto max-w-contenu px-6 pt-8">
        <ul className="m-0 flex list-none flex-wrap gap-x-2.5 gap-y-2.5 p-0 text-[13.5px] font-bold">
          {PAGES.map((page) => {
            const ici = page.href === actuelle;
            return (
              <li key={page.href}>
                <a
                  href={page.href}
                  aria-current={ici ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full border px-5 ${
                    ici ? "border-or-clair/60 text-or-clair" : "border-filet text-secondaire hover:text-clair"
                  }`}
                >
                  {page.libelle}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <main className="mx-auto flex max-w-contenu flex-col gap-24 px-6 pb-[120px] pt-14">{children}</main>
      <Lisere />
      <PiedDePage site={site} annee={themeAnnee.annee} />
    </div>
  );
}

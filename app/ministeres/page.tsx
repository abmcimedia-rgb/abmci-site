import type { Metadata } from "next";
import { PageInterieure } from "@/components/layout/PageInterieure";
import { BoutonOr, Surtitre } from "@/components/ui";
import { chargerSite } from "@/lib/contenu";
import { lienTelephone } from "@/lib/texte";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Les Ministères d’Alliance · Églises ABMCI",
  description:
    "Soins pastoraux, jeunesse, femmes, hommes, louange : les Ministères d’Alliance des Églises ABMCI, pour trouver sa place et servir.",
  alternates: { canonical: "/ministeres" },
};

const MINISTERES = [
  {
    nom: "Soins pastoraux",
    pour: "Ministère des soins pastoraux",
    description: "L’accompagnement des membres de l’Église : l’écoute, la prière et le suivi de chacun.",
    couleur: "bg-colonne-1",
  },
  {
    nom: "Yalduph",
    pour: "Jeunesse d’Alliance",
    description: "Le ministère des jeunes de l’Église.",
    couleur: "bg-colonne-2",
  },
  {
    nom: "Beriyth",
    pour: "Femmes d’Alliance",
    description: "Le ministère des femmes de l’Église.",
    couleur: "bg-colonne-5",
  },
  {
    nom: "Yakhol",
    pour: "Hommes d’Alliance",
    description: "Le ministère des hommes de l’Église.",
    couleur: "bg-colonne-6",
  },
  {
    nom: "Alliance de Bénédiction",
    pour: "Musique gospel",
    description: "Le ministère de la louange et de la musique gospel.",
    couleur: "bg-colonne-4",
  },
];

export default async function Ministeres() {
  const site = await chargerSite();

  return (
    <PageInterieure actuelle="/ministeres">
      <header className="flex max-w-[900px] flex-col gap-6">
        <Surtitre>Nos directions et ministères</Surtitre>
        <h1 className="font-serif text-[clamp(52px,7.4vw,112px)] leading-[.95]">
          Les Ministères <span className="italic text-or">d’Alliance</span>
        </h1>
        <p className="font-serif text-[clamp(22px,2.4vw,30px)] italic leading-[1.4]">
          Une Église exceptionnelle pour des hommes de grandeur.
        </p>
        <p className="max-w-[720px] text-[17px] leading-[1.75] text-secondaire">
          À chaque âge et à chaque saison de la vie, un ministère pour être accompagné, grandir et servir.
        </p>
      </header>

      <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {MINISTERES.map((ministere) => (
          <li key={ministere.nom} className="flex flex-col gap-4 overflow-hidden rounded-[24px] border border-filet">
            <span aria-hidden="true" className={`h-1.5 ${ministere.couleur}`} />
            <div className="flex flex-1 flex-col gap-3 px-7 pb-8 pt-4">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-or-clair">{ministere.pour}</p>
              <h2 className="font-serif text-[40px] leading-[1.05]">{ministere.nom}</h2>
              <p className="text-[16px] leading-[1.7] text-secondaire">{ministere.description}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-[28px] bg-pastoral px-7 py-12 sm:px-12">
        <div className="flex max-w-[640px] flex-col gap-3.5">
          <h2 className="font-serif text-[clamp(32px,3.8vw,48px)] leading-[1.08]">
            Rejoindre <span className="italic text-or">un ministère</span>
          </h2>
          <p className="text-[16.5px] leading-[1.7] text-pastoral-texte">
            Laissez-nous vos coordonnées ou appelez-nous : l’équipe d’accueil vous mettra en relation avec les
            responsables du ministère qui vous correspond.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <BoutonOr href="/nouveaux" className="px-8 py-[17px] text-[15px]">
            Prendre contact
          </BoutonOr>
          <a href={lienTelephone(site.telephone)} className="inline-flex min-h-11 items-center font-serif text-[26px] text-or-clair underline-offset-4 hover:underline">
            {site.telephone}
          </a>
        </div>
      </section>
    </PageInterieure>
  );
}

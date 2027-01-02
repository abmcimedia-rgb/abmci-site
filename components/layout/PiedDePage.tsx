import Image from "next/image";
import type { Site } from "@/lib/contenu";
import { Conteneur, Lisere } from "@/components/ui";
import { lienTelephone } from "@/lib/texte";

type Lien = { libelle: string; href: string | null };

function Colonne({ titre, liens }: { titre: string; liens: Lien[] }) {
  const visibles = liens.filter((l): l is { libelle: string; href: string } => l.href !== null);
  if (visibles.length === 0) return null;
  return (
    <div className="flex flex-[1_1_160px] flex-col text-[15px]">
      <span className="pb-3.5 font-extrabold text-clair">{titre}</span>
      {visibles.map((lien) => (
        <a key={lien.href} href={lien.href} className="flex min-h-11 items-center">
          {lien.libelle}
        </a>
      ))}
    </div>
  );
}

export function PiedDePage({ site, annee }: { site: Site; annee: number }) {
  return (
    <footer id="contact" className="border-t border-filet-doux text-secondaire">
      <Lisere />
      <Conteneur className="flex flex-col gap-12 pb-10 pt-[72px]">
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-[2_1_300px] flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image src="/images/logo-abmci.png" alt="" width={44} height={44} />
              <span className="font-extrabold tracking-[.16em] text-clair">{site.nom}</span>
            </div>
            <p className="max-w-[360px] font-serif text-[30px] leading-[1.15] text-clair">{site.slogan}</p>
          </div>
          <div className="flex flex-[1_1_200px] flex-col gap-1.5 text-[15px]">
            <span className="pb-2 font-extrabold text-clair">Contact</span>
            <span>
              {site.lieu.split(",")[0]}, {site.adresse}
            </span>
            <a href={lienTelephone(site.telephone)} className="flex min-h-11 items-center">
              {site.telephone}
            </a>
            {site.email && (
              <a href={`mailto:${site.email}`} className="flex min-h-11 items-center">
                {site.email}
              </a>
            )}
          </div>
          <Colonne
            titre="Nous suivre"
            liens={[
              { libelle: "YouTube", href: site.reseaux.youtube },
              { libelle: "Facebook", href: site.reseaux.facebook },
              { libelle: "Instagram", href: site.reseaux.instagram },
            ]}
          />
          <Colonne
            titre="Aller plus loin"
            liens={[
              { libelle: "Notre vision", href: "/vision" },
              { libelle: "Les Ministères d’Alliance", href: "/ministeres" },
              { libelle: "Traités d’évangélisation", href: "/traites" },
              { libelle: "Librairie d’Alliance", href: site.liens.librairie },
              ...site.sites.filter((s) => s.url !== site.liens.librairie).map((s) => ({ libelle: s.nom, href: s.url })),
            ]}
          />
        </div>
        <p className="border-t border-filet-doux pt-6 text-[13.5px]">
          © {annee} ABMCI Côte d’Ivoire. Tous droits réservés.
        </p>
      </Conteneur>
    </footer>
  );
}

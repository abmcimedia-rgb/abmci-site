import Image from "next/image";
import type { Site } from "@/lib/contenu";
import { BoutonOr } from "@/components/ui";
import { MenuMobile } from "./MenuMobile";
import { liensMenu } from "./navigation";

/** Menu en pilule translucide, posé sur le visuel d'ouverture. */
export function EnTete({ site, annee, avecAgenda }: { site: Site; annee: number; avecAgenda: boolean }) {
  const liens = liensMenu(annee, avecAgenda);
  return (
    <header className="relative px-6 pt-[22px]">
      <div className="mx-auto flex max-w-contenu items-center justify-between gap-x-5 gap-y-3 rounded-full border border-or-clair/30 bg-[rgb(12_13_20/.62)] py-2.5 pl-[18px] pr-3 backdrop-blur-[14px]">
        <a href="#top" className="flex min-h-11 shrink-0 items-center gap-3">
          <Image src="/images/logo-abmci.png" alt={`Logo ${site.nom}`} width={40} height={40} />
          {/* Le nom s'efface quand la place manque : le logo porte déjà le nom dans son texte alternatif. */}
          <span className="hidden whitespace-nowrap text-sm font-extrabold tracking-[.16em] min-[480px]:inline menu:hidden min-[1280px]:inline">
            {site.nom}
          </span>
        </a>
        <nav aria-label="Navigation principale" className="hidden gap-x-3.5 whitespace-nowrap text-[13px] font-semibold text-[#E4DECD] menu:flex min-[1280px]:gap-x-[22px] min-[1280px]:text-sm">
          {liens.map((lien) => (
            <a key={lien.href} href={lien.href} className="py-3">
              {lien.libelle}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2.5">
          {site.liens.don && (
            <BoutonOr href={site.liens.don} className="whitespace-nowrap px-5 py-[13px] text-sm menu:px-6">
              Faire un don
            </BoutonOr>
          )}
          <MenuMobile liens={liens} />
        </div>
      </div>
    </header>
  );
}

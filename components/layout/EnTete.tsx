import Image from "next/image";
import type { Site } from "@/lib/contenu";
import { BoutonOr } from "@/components/ui";
import { MenuMobile } from "./MenuMobile";
import { liensMenu } from "./navigation";

/** Menu en pilule translucide, posé sur le visuel d'ouverture. */
export function EnTete({ site, avecAgenda, base = "" }: { site: Site; avecAgenda: boolean; base?: string }) {
  const liens = liensMenu(avecAgenda, base);
  return (
    <header className="relative px-6 pt-[22px]">
      <div className="mx-auto flex max-w-contenu items-center justify-between gap-x-5 gap-y-3 rounded-full border border-or-clair/30 bg-[rgb(12_13_20/.62)] py-2.5 pl-[18px] pr-3 backdrop-blur-[14px]">
        <a href={base || "#top"} className="flex min-h-11 shrink-0 items-center gap-3">
          <Image src="/images/logo-abmci.png" alt={`Logo ${site.nom}`} width={40} height={40} />
          {/* Le nom s'efface quand la place manque : le logo porte déjà le nom dans son texte alternatif. */}
          <span className="hidden whitespace-nowrap text-sm font-extrabold tracking-[.16em] min-[480px]:inline menu:hidden min-[1280px]:inline">
            {site.nom}
          </span>
        </a>
        <nav aria-label="Navigation principale" className="hidden gap-x-4 whitespace-nowrap text-[11.5px] font-bold uppercase tracking-[.14em] text-[#E4DECD] menu:flex min-[1280px]:gap-x-5 min-[1280px]:text-xs min-[1280px]:tracking-[.1em]">
          {liens.filter((lien) => lien.ecran !== "mobile").map((lien) => (
            <a key={lien.href} href={lien.href} className="py-3 hover:text-or-clair">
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
          <MenuMobile liens={liens.filter((lien) => lien.ecran !== "large")} />
        </div>
      </div>
    </header>
  );
}

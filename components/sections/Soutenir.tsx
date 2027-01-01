import type { Site } from "@/lib/contenu";
import { BoutonOr, Surtitre } from "@/components/ui";
import { sansGuillemets } from "@/lib/texte";

/** Invitation à soutenir l'œuvre : verset, référence et bouton de don. */
export function Soutenir({ don, lien }: { don: Site["don"]; lien: string | null }) {
  return (
    <section className="mx-auto flex max-w-[920px] flex-col items-center gap-7 px-6 py-[120px] text-center">
      <Surtitre>Soutenir l’œuvre</Surtitre>
      <p className="font-serif text-[clamp(32px,4.2vw,58px)] italic leading-[1.15]">« {sansGuillemets(don.verset)} »</p>
      <p className="text-[13px] font-extrabold uppercase tracking-[.2em] text-secondaire">{don.reference}</p>
      {lien && (
        <BoutonOr href={lien} className="px-9 py-[18px] text-[15.5px]">
          Faire un don
        </BoutonOr>
      )}
    </section>
  );
}

import type { Site } from "@/lib/contenu";
import { Surtitre } from "@/components/ui";

/** Les rendez-vous du programme, en lignes. */
export function RendezVous({ site }: { site: Site }) {
  return (
    <section id="programme" className="mx-auto flex max-w-contenu flex-col gap-10 px-6 pb-[120px]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="flex flex-col gap-3.5">
          <Surtitre>Le programme de l’église</Surtitre>
          <h2 className="font-serif text-[clamp(44px,5.6vw,84px)] leading-none">
            Nos <span className="italic text-or">rendez-vous</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[15.5px] leading-[1.65] text-secondaire">
          {site.lieu}. {site.adresse}. Infoline {site.telephone}.
        </p>
      </div>
      <div className="flex flex-col border-b border-filet">
        {site.programme.map((rdv) => (
          <div key={rdv.nom} className="flex flex-wrap items-baseline gap-x-8 gap-y-1.5 border-t border-filet py-[26px]">
            <span className="flex-[0_1_300px] text-[13px] font-extrabold uppercase tracking-[.16em] text-secondaire">
              {rdv.quand}
            </span>
            <span className="flex-[1_1_300px] font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">{rdv.nom}</span>
            <span className="whitespace-nowrap font-serif text-[clamp(26px,2.6vw,38px)] italic text-or">
              {rdv.horaire}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

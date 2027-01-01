import Image from "next/image";
import type { Site } from "@/lib/contenu";
import { Surtitre, TexteAccent } from "@/components/ui";
import { sansGuillemets } from "@/lib/texte";

/** Citation du Pasteur à gauche, photo du couple pastoral à droite dans un cadre simple. */
export function MotDuPasteur({ mot }: { mot: Site["motDuPasteur"] }) {
  return (
    <section id="pasteurs" className="bg-pastoral">
      <div className="mx-auto flex max-w-contenu flex-wrap items-end gap-x-[72px] gap-y-12 px-6 pt-28">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[26px] pb-28">
          <Surtitre>Un mot du Pasteur</Surtitre>
          <p className="font-serif text-[clamp(38px,4.6vw,66px)] leading-[1.04]">
            « <TexteAccent texte={sansGuillemets(mot.citation)} accent={mot.accent} /> »
          </p>
          <p className="max-w-[520px] text-[17px] leading-[1.7] text-pastoral-texte">{mot.texte}</p>
          <div className="flex flex-col gap-1">
            <span className="font-extrabold">{mot.auteur}</span>
            <span className="text-[14.5px] text-pastoral-texte">{mot.fonction}</span>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 mx-auto flex-[0_1_440px]">
          <Image
            src={mot.photo}
            alt={mot.altPhoto}
            width={1200}
            height={1500}
            sizes="(min-width: 488px) 440px, calc(100vw - 48px)"
            className="block aspect-[4/5] w-full rounded-t-[28px] object-cover object-top"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgb(13_22_52/0),#0D1634_72%)] px-6 pb-[22px] pt-[70px] text-center text-[13px] font-extrabold uppercase tracking-[.16em] text-or-clair">
            {mot.legendePhoto}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

import Image from "next/image";
import { FUSEAU } from "@/lib/contenu/mois";
import type { Predications } from "@/lib/youtube";
import { Surtitre } from "@/components/ui";

function dateEnClair(iso: string): string {
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: FUSEAU }).format(
    new Date(iso),
  );
  // En français, le premier jour du mois s'écrit « 1er ».
  return date.replace(/^1 /, "1er ");
}

/** Dernière vidéo de la chaîne en grande carte, puis les trois précédentes. */
export function ALaUne({ predications }: { predications: Predications }) {
  const { aLaUne, precedentes, chaine } = predications;
  const accroche = aLaUne.enDirect
    ? `En direct en ce moment sur la chaîne ${chaine}.`
    : aLaUne.publieLe
      ? `Diffusée le ${dateEnClair(aLaUne.publieLe)} sur la chaîne ${chaine}. À revoir en intégralité.`
      : `À revoir en intégralité sur la chaîne ${chaine}.`;
  // Un titre long garde une taille qui tient sur trois lignes au plus.
  const tailleTitre =
    aLaUne.titre.length > 44 ? "text-[clamp(34px,4.2vw,62px)] leading-[1.04]" : "text-[clamp(48px,6.4vw,96px)] leading-[.98]";

  return (
    <section id="une" className="mx-auto flex max-w-contenu flex-col gap-11 px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
          <Surtitre>À la une · Dernière prédication</Surtitre>
          <h2 className={`font-serif ${tailleTitre}`}>{aLaUne.titre}</h2>
        </div>
        <p className="max-w-[340px] leading-[1.65] text-secondaire">{accroche}</p>
      </div>

      <a
        href={aLaUne.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Regarder ${aLaUne.titre} sur YouTube`}
        className="relative flex aspect-[16/7.4] min-h-[300px] flex-col justify-between overflow-hidden rounded-[32px] border border-or-clair/30 bg-[#0B0C12] p-[clamp(20px,3vw,40px)]"
      >
        <Image
          src={aLaUne.miniature}
          alt=""
          fill
          sizes="(min-width: 1288px) 1192px, calc(100vw - 48px)"
          className="object-cover"
        />
        {/* Voile sombre : le bouton et les textes restent lisibles sur n'importe quelle miniature. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_8_12/.72)_0%,rgb(7_8_12/.42)_45%,rgb(7_8_12/.86)_100%)]"
        />
        <span className="relative self-start rounded-full bg-[#C8102E] px-4 py-[9px] text-xs font-extrabold uppercase tracking-[.16em] text-white">
          {aLaUne.enDirect ? "En direct" : "Rediffusion"}
        </span>
        <span
          aria-hidden="true"
          className="relative flex size-28 animate-pulsation items-center justify-center self-center rounded-full bg-[linear-gradient(135deg,#FFF3CC,#E2B657)]"
        >
          <svg width="38" height="38" viewBox="0 0 24 24" className="fill-encre">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="relative flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm font-bold">
          <span>{chaine} · YouTube</span>
          {aLaUne.duree && <span>Durée {aLaUne.duree}</span>}
        </span>
      </a>

      {precedentes.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10">
          {precedentes.map((video) => (
            <a
              key={video.url}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-1.5 border-t border-filet py-[22px]"
            >
              {video.duree && (
                <span className="text-xs font-extrabold uppercase tracking-[.16em] text-secondaire">{video.duree}</span>
              )}
              <span className="font-serif text-[27px] leading-[1.15]">{video.titre}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

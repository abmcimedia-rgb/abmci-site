import { FUSEAU } from "@/lib/contenu/mois";
import type { Predications } from "@/lib/youtube";
import { Surtitre } from "@/components/ui";
import { LecteurVideo } from "./LecteurVideo";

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

      <div className="flex flex-col gap-4">
        <LecteurVideo
          videoId={aLaUne.videoId}
          titre={aLaUne.titre}
          miniature={aLaUne.miniature}
          chaine={chaine}
          duree={aLaUne.duree}
          enDirect={aLaUne.enDirect}
        />
        <a
          href={aLaUne.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center self-end text-sm font-bold text-or-clair underline-offset-4 hover:underline"
        >
          Voir sur YouTube
        </a>
      </div>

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

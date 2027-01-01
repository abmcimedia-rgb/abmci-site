import Image from "next/image";
import type { Collection as DonneesCollection } from "@/lib/contenu";

/** Les douze couvertures en bande horizontale défilante, avec accroche magnétique. */
export function Collection({
  volumes,
  nom,
  volumeCourant,
}: {
  volumes: DonneesCollection;
  nom: string;
  volumeCourant: number;
}) {
  return (
    <section id="collection" className="flex flex-col gap-9 pb-[120px] pt-12">
      <div className="mx-auto flex w-full max-w-contenu flex-wrap items-end justify-between gap-x-10 gap-y-3 px-6">
        <h2 className="font-serif text-[clamp(38px,4.4vw,64px)] leading-none">
          Douze mois, <span className="italic text-or">douze volumes</span>
        </h2>
        <p className="text-[15px] text-secondaire">Collection {nom} · faites défiler →</p>
      </div>
      {/* La première couverture s'aligne sur le bord gauche du contenu (1240 px), à 24 px sur téléphone. */}
      <div
        role="group"
        aria-label={`Les ${volumes.length} dévotionnels de la collection ${nom}`}
        tabIndex={0}
        className="bande flex snap-x snap-mandatory scroll-px-[max(24px,calc((100%-1192px)/2))] gap-[22px] overflow-x-auto px-[max(24px,calc((100%-1192px)/2))] pb-[22px] pt-2"
      >
        {volumes.map((volume) => {
          const courant = volume.volume === volumeCourant;
          return (
            <div key={volume.volume} className="flex flex-[0_0_232px] snap-start flex-col gap-1.5">
              <div className="relative mb-3">
                <Image
                  src={volume.couverture}
                  alt={volume.alt}
                  width={376}
                  height={572}
                  sizes="232px"
                  className={`aspect-[376/572] w-full rounded-lg object-cover shadow-[0_24px_50px_rgb(0_0_0/.55)] ${
                    courant ? "outline-2 outline-offset-4 outline-or" : ""
                  }`}
                />
              </div>
              <span className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-or-clair">
                {volume.mois}
                {courant && <span className="fond-or rounded-full px-2.5 py-1 text-[10px] tracking-[.12em]">Ce mois-ci</span>}
              </span>
              <span className="font-serif text-[26px] leading-[1.1]">{volume.titre}</span>
              <span className="text-[13.5px] leading-normal text-secondaire">
                {volume.theme} · {volume.reference}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

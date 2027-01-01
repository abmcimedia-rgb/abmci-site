"use client";

import { useRef, useState } from "react";
import type { Predications as Donnees, VideoPrecedente } from "@/lib/youtube";
import { LecteurVideo } from "./LecteurVideo";

const identifiant = (url: string) => /[?&]v=([\w-]{11})/.exec(url)?.[1];

/** Le grand lecteur et les prédications précédentes : un clic sur l'une d'elles la lit dans le lecteur. */
export function Predications({ predications }: { predications: Donnees }) {
  const { aLaUne, precedentes, chaine } = predications;
  const [choisie, setChoisie] = useState<{ videoId: string; video: VideoPrecedente } | null>(null);
  const lecteur = useRef<HTMLDivElement>(null);
  const courante = choisie ?? { videoId: aLaUne.videoId, video: aLaUne };

  return (
    <>
      <div ref={lecteur} className="flex scroll-mt-6 flex-col gap-4">
        <LecteurVideo
          key={courante.videoId}
          videoId={courante.videoId}
          titre={courante.video.titre}
          miniature={aLaUne.miniature}
          chaine={chaine}
          duree={aLaUne.duree}
          enDirect={aLaUne.enDirect}
          lectureImmediate={choisie !== null}
        />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p aria-live="polite" className="text-sm font-bold text-secondaire">
            {choisie && `En lecture : ${choisie.video.titre}`}
          </p>
          <a
            href={courante.video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex min-h-11 items-center text-sm font-bold text-or-clair underline-offset-4 hover:underline"
          >
            Voir sur YouTube
          </a>
        </div>
      </div>

      {precedentes.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10">
          {precedentes.map((video) => {
            const videoId = identifiant(video.url);
            return (
              <a
                key={video.url}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-current={choisie?.videoId === videoId ? "true" : undefined}
                onClick={(e) => {
                  // Sans identifiant lisible, le lien ouvre YouTube comme avant.
                  if (!videoId) return;
                  e.preventDefault();
                  setChoisie({ videoId, video });
                  lecteur.current?.scrollIntoView({
                    block: "start",
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                  });
                }}
                className="group flex flex-col gap-1.5 border-t border-filet py-[22px] aria-[current]:border-or"
              >
                <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-secondaire">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 fill-or-clair">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  {video.duree ?? "Lire"}
                </span>
                <span className="font-serif text-[27px] leading-[1.15] underline-offset-4 group-hover:underline">
                  {video.titre}
                </span>
              </a>
            );
          })}
        </div>
      )}
    </>
  );
}

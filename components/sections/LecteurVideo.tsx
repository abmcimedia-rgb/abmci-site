"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  videoId: string;
  titre: string;
  miniature: string;
  chaine: string;
  duree?: string;
  enDirect: boolean;
  /** Démarre la lecture sans passer par la miniature (vidéo choisie dans la liste). */
  lectureImmediate?: boolean;
};

/**
 * Affiche la miniature entière (16:9) ; au clic, la vidéo se lit sur place.
 * Le lecteur YouTube n'est chargé qu'à ce moment-là : la page reste rapide
 * et aucun traceur YouTube n'est déposé avant que le visiteur ne le demande.
 */
export function LecteurVideo({ videoId, titre, miniature, chaine, duree, enDirect, lectureImmediate = false }: Props) {
  const [lecture, setLecture] = useState(lectureImmediate);
  const cadre = "relative aspect-video overflow-hidden rounded-[32px] border border-or-clair/30 bg-[#0B0C12]";

  if (lecture) {
    return (
      <div className={cadre}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={titre}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLecture(true)}
      aria-label={`Lire la vidéo : ${titre}`}
      className={`${cadre} flex w-full cursor-pointer flex-col justify-between p-[clamp(16px,3vw,40px)] text-left`}
    >
      <Image
        src={miniature}
        alt=""
        fill
        sizes="(min-width: 1288px) 1192px, calc(100vw - 48px)"
        className="object-cover"
      />
      {/* Voile léger en haut et en bas seulement : la bannière reste visible, les mentions restent lisibles. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_8_12/.55)_0%,rgb(7_8_12/0)_28%,rgb(7_8_12/0)_68%,rgb(7_8_12/.8)_100%)]"
      />
      <span className="relative self-start rounded-full bg-[#C8102E] px-4 py-[9px] text-xs font-extrabold uppercase tracking-[.16em] text-white">
        {enDirect ? "En direct" : "Rediffusion"}
      </span>
      <span
        aria-hidden="true"
        className="relative flex size-[clamp(64px,9vw,112px)] animate-pulsation items-center justify-center self-center rounded-full bg-[linear-gradient(135deg,#FFF3CC,#E2B657)]"
      >
        <svg viewBox="0 0 24 24" className="size-1/3 fill-encre">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="relative flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm font-bold">
        <span>{chaine} · YouTube</span>
        {duree && <span>Durée {duree}</span>}
      </span>
    </button>
  );
}

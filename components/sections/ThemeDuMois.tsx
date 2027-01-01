import Image from "next/image";
import type { CSSProperties } from "react";
import type { ThemeMois } from "@/lib/contenu";
import { TexteAccent } from "@/components/ui";

/** Thème du mois : bannière sur toute la largeur, titre, introduction et les semaines en cartes. */
export function ThemeDuMois({ theme }: { theme: ThemeMois }) {
  // Les couleurs du mois viennent du contenu : chaque mois a sa teinte de fond et son accent.
  const couleurs = { "--fond-mois": theme.couleurFond, "--accent-mois": theme.couleurAccent } as CSSProperties;
  const alt = theme.altBanniere ?? `Visuel du thème de ${theme.libelle.toLowerCase()} : « ${theme.titre} », ${theme.reference}`;
  const texteDoux = "text-[color-mix(in_srgb,white_78%,var(--fond-mois))]";

  return (
    <section id="mois" className="bg-(--fond-mois)" style={couleurs}>
      <Image
        src={theme.banniere}
        alt={alt}
        width={2560}
        height={1013}
        sizes="100vw"
        className="block aspect-[2000/791] w-full object-cover"
      />
      <div className="mx-auto flex max-w-contenu flex-col gap-12 px-6 pb-[104px] pt-[72px]">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
            <p className="text-[13px] font-extrabold uppercase tracking-[.24em] text-(--accent-mois)">
              Thème du mois · {theme.libelle}
            </p>
            <h2 className="font-serif text-[clamp(42px,5vw,76px)] leading-none">
              <TexteAccent texte={theme.titre} accent={theme.accent} classeAccent="text-(--accent-mois)" />
            </h2>
          </div>
          <p className={`min-w-0 flex-[1_1_380px] text-[17px] leading-[1.7] ${texteDoux}`}>
            {theme.introduction}
            {theme.citationCourte && <> « {theme.citationCourte} »</>}
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4">
          {theme.semaines.map((semaine) => (
            <div
              key={semaine.numero}
              className="flex min-h-[170px] flex-col gap-7 rounded-[20px] border border-[color-mix(in_srgb,var(--accent-mois)_28%,transparent)] bg-white/[.06] px-6 py-[26px]"
            >
              <span className="font-serif text-[44px] italic leading-none text-(--accent-mois)">{semaine.numero}</span>
              <span className="mt-auto flex flex-col gap-1.5">
                <span className={`text-xs font-extrabold uppercase tracking-[.16em] ${texteDoux}`}>{semaine.jours}</span>
                <span className="font-serif text-[25px] leading-[1.15]">{semaine.titre}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Site, ThemeAnnee } from "@/lib/contenu";
import { EnTete } from "@/components/layout/EnTete";
import { Lisere } from "@/components/ui";
import { couperAccent } from "@/lib/texte";

const delai = (secondes: number) => ({ "--delai": `${secondes}s` }) as CSSProperties;

/** Ouverture plein écran : visuel de l'année, menu, titre doré et deux boutons. */
export function Ouverture({ site, theme, avecAgenda }: { site: Site; theme: ThemeAnnee; avecAgenda: boolean }) {
  const titre = couperAccent(theme.titre);
  return (
    <section id="top" className="relative flex min-h-[900px] flex-col overflow-hidden">
      {/* Cadré depuis le bas et zoomé : le bandeau de texte en haut de l'image reste hors champ. */}
      <Image
        src={theme.visuel}
        alt=""
        fill
        priority
        sizes="160vw"
        className="origin-bottom scale-[1.42] animate-zoom-lent object-cover object-bottom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(62%_46%_at_50%_58%,rgb(7_8_12/.8)_0%,rgb(7_8_12/0)_100%),linear-gradient(180deg,rgb(7_8_12/.92)_0%,rgb(7_8_12/.74)_34%,rgb(7_8_12/.8)_72%,#07080C_100%)]"
      />
      <EnTete site={site} annee={theme.annee} avecAgenda={avecAgenda} />
      <div className="relative mx-auto flex w-full max-w-contenu flex-1 flex-col items-center justify-center gap-[26px] px-6 pb-14 pt-[72px] text-center">
        <p className="apparition text-[13px] font-extrabold uppercase tracking-[.32em] text-or-clair" style={delai(0)}>
          {theme.surtitre}
        </p>
        <h1 className="titre-dore px-[.08em] pb-[.08em] font-serif text-[clamp(76px,14.5vw,216px)] leading-[.88] tracking-[-.02em]">
          {titre.debut}
          <span className="italic">{titre.accent}</span>
        </h1>
        <p
          className="apparition max-w-[760px] font-serif text-[clamp(21px,2.4vw,30px)] italic leading-[1.35]"
          style={delai(0.3)}
        >
          « {theme.versetCourt} »
        </p>
        <p
          className="apparition text-[13px] font-extrabold uppercase tracking-[.2em] text-or-clair"
          style={delai(0.38)}
        >
          {theme.referenceCourte}
        </p>
        <div className="apparition flex flex-wrap justify-center gap-3.5 pt-2.5" style={delai(0.5)}>
          <a
            href="#une"
            className="inline-flex items-center gap-2.5 rounded-full bg-clair px-[30px] py-[17px] text-[15px] font-extrabold text-fond"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 4v16l13-8z" />
            </svg>
            Voir la dernière prédication
          </a>
          {site.liens.nouveaux && (
            <a
              href={site.liens.nouveaux}
              className="rounded-full border-[1.5px] border-clair/55 bg-fond/35 px-[30px] py-4 text-[15px] font-bold"
            >
              Je suis nouveau
            </a>
          )}
        </div>
      </div>
      <Lisere epais />
    </section>
  );
}

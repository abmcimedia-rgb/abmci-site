"use client";

import { useState } from "react";
import type { ThemeAnnee } from "@/lib/contenu";
import { Surtitre, TexteAccent } from "@/components/ui";

/** Les sept colonnes du thème de l'année : la colonne choisie s'élève et s'illumine. */
export function SeptColonnes({ theme }: { theme: ThemeAnnee }) {
  // La colonne dorée (4) est sélectionnée au départ.
  const [choisie, setChoisie] = useState(3);
  const colonne = theme.colonnes[choisie] ?? theme.colonnes[0];

  return (
    <section id="colonnes" className="mx-auto flex max-w-contenu flex-col gap-14 px-6 py-[120px]">
      <div className="flex flex-col items-center gap-[18px] text-center">
        <Surtitre>Thème de l’année · {theme.referenceColonnes}</Surtitre>
        <h2 className="max-w-[980px] font-serif text-[clamp(44px,6vw,92px)] leading-none">
          <TexteAccent texte={theme.versetColonnes} accent={theme.accentColonnes} />
        </h2>
        <p className="text-secondaire">Touchez une colonne pour découvrir ce que porte sa couleur.</p>
      </div>

      <div className="flex flex-wrap items-end gap-x-16 gap-y-12">
        <div
          role="group"
          aria-label="Les sept colonnes de la sagesse"
          className="flex h-[400px] min-w-0 flex-[1.4_1_340px] items-end gap-[clamp(5px,1.2vw,16px)] rounded-b border-b-[10px] border-or"
        >
          {theme.colonnes.map((c, index) => {
            const active = index === choisie;
            return (
              <button
                key={c.numero}
                type="button"
                aria-pressed={active}
                aria-label={`Colonne ${c.nom} : ${c.sens}`}
                onClick={() => setChoisie(index)}
                className={`min-w-0 flex-1 rounded-t-[10px] border-0 border-t-[16px] border-solid border-or p-0 transition-[height,opacity] duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
                  active ? "h-full opacity-100" : "h-[74%] opacity-[.72]"
                }`}
                style={{
                  background: `linear-gradient(180deg, ${c.couleurHaut} 0%, ${c.couleurBas} 100%)`,
                  boxShadow: active ? `0 0 70px ${c.couleurHaut}` : "none",
                }}
              />
            );
          })}
        </div>
        {colonne && (
          <div aria-live="polite" className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 pb-2.5">
            <span className="text-[13px] font-extrabold uppercase tracking-[.2em] text-or-clair">
              Colonne {colonne.numero} sur {theme.colonnes.length}
            </span>
            <h3 className="font-serif text-[clamp(40px,4.4vw,64px)] leading-none">
              La colonne <span className="italic">{colonne.nom}</span>
            </h3>
            <p className="text-[21px] leading-normal">{colonne.sens}</p>
            <p className="text-sm font-extrabold uppercase tracking-[.14em] text-secondaire">{colonne.reference}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-10">
        {theme.piliers.map((pilier) => (
          <div key={pilier.cle} className="flex flex-col gap-1.5 border-t border-filet py-6">
            <span className="text-xs font-extrabold uppercase tracking-[.18em] text-or-clair">{pilier.cle}</span>
            <span className="font-serif text-[32px] leading-[1.15]">{pilier.valeur}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

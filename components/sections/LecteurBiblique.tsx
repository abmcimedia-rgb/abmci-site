"use client";

import { useRef } from "react";
import type { Passage } from "@/lib/bible";

/** Bouton « Lire le passage » : ouvre la lecture du jour dans une fenêtre, sans quitter la page. */
export function LecteurBiblique({ passage }: { passage: Passage }) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const plusieursChapitres = passage.chapitres.length > 1;

  return (
    <>
      <button
        type="button"
        onClick={() => fenetre.current?.showModal()}
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-solid border-[#6E5410] bg-transparent px-[18px] text-[13.5px] font-bold text-[#4A3807] hover:bg-[#6E5410] hover:text-papier"
      >
        Lire le passage
      </button>
      <dialog
        ref={fenetre}
        aria-labelledby="titre-lecture-biblique"
        // Un clic sur le fond (la fenêtre elle-même, hors de son contenu) la referme.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[min(86dvh,860px)] w-[min(680px,calc(100vw-32px))] overflow-hidden rounded-[24px] border-0 bg-papier p-0 text-papier-encre shadow-[0_40px_120px_rgb(0_0_0/.5)] backdrop:bg-[rgb(7_8_12/.78)] open:flex open:flex-col"
      >
        <header className="flex items-start justify-between gap-4 border-0 border-b border-solid border-[#D6CCB4] px-[clamp(20px,4vw,36px)] py-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#6E5410]">Lecture du jour</span>
            <h3 id="titre-lecture-biblique" className="font-serif text-[clamp(28px,4vw,38px)] leading-[1.05]">
              {passage.reference}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => fenetre.current?.close()}
            className="min-h-11 shrink-0 rounded-full border border-solid border-[#B9AE93] bg-transparent px-[18px] text-sm font-bold text-papier-encre hover:bg-papier-fonce"
          >
            Fermer
          </button>
        </header>
        <div className="flex flex-col gap-5 overflow-y-auto px-[clamp(20px,4vw,36px)] py-6" tabIndex={0}>
          {passage.chapitres.map((chapitre) => (
            <div key={chapitre.chapitre} className="flex flex-col gap-2.5">
              {plusieursChapitres && (
                <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#6E5410]">
                  Chapitre {chapitre.chapitre}
                </span>
              )}
              {chapitre.versets.map((verset) => (
                <p key={verset.numero} className="text-[17px] leading-[1.75]">
                  <sup className="mr-1.5 text-[11px] font-extrabold text-[#6E5410]">{verset.numero}</sup>
                  {verset.texte}
                </p>
              ))}
            </div>
          ))}
          <span className="pt-1 text-[13px] text-[#6B6350]">Bible {passage.version}</span>
        </div>
      </dialog>
    </>
  );
}

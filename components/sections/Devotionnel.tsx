"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { Passage } from "@/lib/bible";
import type { Devotionnel as DonneesDevotionnel } from "@/lib/contenu";
import { jourCourant } from "@/lib/contenu/mois";
import { LecteurBiblique } from "./LecteurBiblique";
import { Surtitre, TexteAccent } from "@/components/ui";

/** La date ne change pas pendant la visite : rien à écouter. */
const sansAbonnement = () => () => {};

/** Extrait gratuit du dévotionnel : sélecteur de jours en pages de calendrier et carte « livre ouvert ». */
export function Devotionnel({
  devotionnel,
  abreviation,
  lectures,
  aujourdhui,
}: {
  devotionnel: DonneesDevotionnel;
  abreviation: string;
  /** Texte de la lecture de chaque jour, dans l'ordre de l'extrait ; `null` si la référence n'a pas été comprise. */
  lectures: (Passage | null)[];
  /** Date du jour (« AAAA-MM-JJ », heure d'Abidjan) au moment où la page a été produite. */
  aujourdhui: string;
}) {
  // Le jour ouvert par défaut est celui de la date du jour, s'il fait partie de l'extrait ; sinon le premier.
  // La page est mise en cache : la date est donc relue dans le navigateur, celle du serveur ne sert qu'au premier rendu.
  const dateDuJour = useSyncExternalStore(sansAbonnement, () => jourCourant(), () => aujourdhui);
  const indexDuJour = Math.max(0, devotionnel.extrait.findIndex((j) => j.date === dateDuJour));
  const [choixManuel, setChoisi] = useState<number | null>(null);
  const choisi = choixManuel ?? indexDuJour;
  const jour = devotionnel.extrait[choisi] ?? devotionnel.extrait[0];
  if (!jour) return null;
  const lecture = lectures[devotionnel.extrait.indexOf(jour)] ?? null;

  return (
    <section id="devotionnel" className="mx-auto flex max-w-contenu flex-col gap-11 px-6 pb-[72px] pt-[120px]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="flex flex-col gap-3.5">
          <Surtitre>Dévotionnel du mois · Extrait gratuit</Surtitre>
          <h2 className="font-serif text-[clamp(48px,6.4vw,96px)] leading-[.98]">
            <TexteAccent texte={devotionnel.titre} accent={devotionnel.accent} />
          </h2>
        </div>
        <div role="group" aria-label="Choisir un jour de l’extrait" className="flex flex-wrap gap-2">
          {devotionnel.extrait.map((j, index) => {
            const actif = index === choisi;
            return (
              <button
                key={j.jour}
                type="button"
                aria-pressed={actif}
                aria-label={`Jour ${j.jour} : ${j.titre}`}
                onClick={() => setChoisi(index)}
                className={`flex h-[68px] w-[58px] flex-col overflow-hidden rounded-xl border-[1.5px] border-solid p-0 ${
                  actif ? "border-or bg-papier text-encre" : "border-[#5A5645] bg-[#12131A] text-clair"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-[21px] items-center justify-center text-[10px] font-extrabold tracking-[.14em] ${
                    actif ? "bg-or text-encre" : "bg-[#2E3040] text-[#D9D4C4]"
                  }`}
                >
                  {abreviation}
                </span>
                <span className="flex flex-1 items-center justify-center font-serif text-[32px] leading-none">
                  {j.jour}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <article
        aria-live="polite"
        className="flex flex-wrap overflow-hidden rounded-[28px] bg-papier text-papier-encre shadow-[0_40px_120px_rgb(226_182_87/.16)]"
      >
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[22px] bg-papier-fonce p-[clamp(28px,4.4vw,60px)]">
          <span className="text-[13px] font-extrabold uppercase tracking-[.16em] text-[#1F5A30]">
            {jour.dateAffichee}
          </span>
          <h3 className="font-serif text-[clamp(40px,4.2vw,60px)] leading-none">{jour.titre}</h3>
          <p className="font-serif text-[25px] italic leading-[1.35] text-[#3A3324]">{jour.verset}</p>
          <span className="text-[13px] font-extrabold uppercase tracking-[.14em] text-[#6E5410]">{jour.reference}</span>
          <div className="mt-auto flex items-center gap-[18px] pt-[18px]">
            <Image
              src={devotionnel.couverture}
              alt={`Couverture du dévotionnel « ${devotionnel.titre} »`}
              width={84}
              height={128}
              className="h-auto w-[84px] -rotate-[4deg] rounded shadow-[0_12px_28px_rgb(26_23_18/.3)]"
            />
            <div className="flex flex-col items-start text-sm leading-[1.55] text-[#4A4333]">
              <span>
                Collection {devotionnel.collection}, volume {devotionnel.volume}
              </span>
              <strong>Lecture du jour : {jour.lecture}</strong>
              {lecture && <LecteurBiblique key={lecture.reference} passage={lecture} />}
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1.25_1_420px] flex-col gap-[18px] p-[clamp(28px,4.4vw,60px)]">
          {jour.meditation.map((paragraphe) => (
            <p key={paragraphe} className="text-[17px] leading-[1.8]">
              {paragraphe}
            </p>
          ))}
          <div className="flex flex-wrap gap-3.5 pt-2.5">
            <div className="flex flex-[1_1_240px] flex-col gap-2 rounded-2xl border border-[#D6CCB4] px-[22px] py-5">
              <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#6E5410]">Prions</span>
              <span className="text-[15.5px] leading-[1.65]">{jour.priere}</span>
            </div>
            <div className="flex flex-[1_1_240px] flex-col gap-2 rounded-2xl bg-fond px-[22px] py-5 text-clair">
              <span className="text-xs font-extrabold uppercase tracking-[.16em] text-or-clair">Je déclare</span>
              <span className="font-serif text-[23px] leading-[1.3]">{jour.declaration}</span>
            </div>
          </div>
        </div>
      </article>

      {devotionnel.mentionAchat && (
        <p className="text-[14.5px] leading-[1.6] text-secondaire">
          {devotionnel.mentionAchat}
          {devotionnel.lienAchat && (
            <>
              {" "}
              <a href={devotionnel.lienAchat} className="font-bold text-or-clair underline-offset-4 hover:underline">
                Visiter la librairie
              </a>
            </>
          )}
        </p>
      )}
    </section>
  );
}

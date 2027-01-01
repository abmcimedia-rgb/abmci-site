import { FUSEAU } from "@/lib/contenu/mois";
import type { Predications as Donnees } from "@/lib/youtube";
import { Surtitre } from "@/components/ui";
import { Predications } from "./Predications";

function dateEnClair(iso: string): string {
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: FUSEAU }).format(
    new Date(iso),
  );
  // En français, le premier jour du mois s'écrit « 1er ».
  return date.replace(/^1 /, "1er ");
}

/** Dernière vidéo de la chaîne en grande carte, puis les trois précédentes. */
export function ALaUne({ predications }: { predications: Donnees }) {
  const { aLaUne, chaine } = predications;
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

      <Predications predications={predications} />
    </section>
  );
}

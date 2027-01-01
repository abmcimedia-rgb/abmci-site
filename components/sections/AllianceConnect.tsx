import Image from "next/image";
import type { Site } from "@/lib/contenu";
import { Surtitre } from "@/components/ui";

/** Met en italique doré le mot choisi dans le titre (champ `accent`), où qu'il soit dans la phrase. */
function TitreApplication({ titre, accent }: { titre: string; accent?: string }) {
  const position = accent ? titre.indexOf(accent) : -1;
  if (!accent || position < 0) return <>{titre}</>;
  return (
    <>
      {titre.slice(0, position)}
      <span className="italic text-or-clair">{accent}</span>
      {titre.slice(position + accent.length)}
    </>
  );
}

/** Promotion de l'application mobile, avec deux écrans de téléphone qui flottent doucement. */
export function AllianceConnect({ application, googlePlay }: { application: Site["application"]; googlePlay: string | null }) {
  const [ecranPrincipal, ecranSecondaire] = application.ecrans;
  const [altPrincipal, altSecondaire] = application.altEcrans;
  const cadre = "block h-auto rounded-t-[36px] border-8 border-b-0 border-solid border-[#0B0B2B]";

  return (
    <section id="app" className="overflow-hidden bg-[linear-gradient(160deg,#1B1464_0%,#2A1C8C_55%,#4A2BC2_100%)]">
      <div className="mx-auto flex max-w-contenu flex-wrap items-end gap-14 px-6 pt-28">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[26px] pb-28">
          <Surtitre>Application mobile · {application.nom}</Surtitre>
          <h2 className="font-serif text-[clamp(52px,7vw,108px)] leading-[.94]">
            <TitreApplication titre={application.titre} accent={application.accent} />
          </h2>
          <p className="max-w-[520px] text-[17.5px] leading-[1.7] text-app-texte">{application.texte}</p>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {application.univers.map((univers) => (
              <li key={univers} className="rounded-full border border-white/35 px-[18px] py-2.5 text-[14.5px] font-semibold">
                {univers}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-[18px] pt-2">
            {googlePlay ? (
              <a
                href={googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-[30px] py-[17px] text-[15px] font-extrabold text-[#1B1464]"
              >
                Télécharger sur Google Play
              </a>
            ) : (
              // Tant que le lien Google Play n'est pas fourni, le bouton est inactif.
              <span
                aria-disabled="true"
                className="cursor-not-allowed rounded-full bg-white/70 px-[30px] py-[17px] text-[15px] font-extrabold text-[#1B1464]"
              >
                Bientôt disponible
              </span>
            )}
            <span className="text-[14.5px] text-app-texte">{application.mention}</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] items-end justify-center gap-6">
          {ecranPrincipal && (
            <Image
              src={ecranPrincipal}
              alt={altPrincipal ?? ""}
              width={360}
              height={718}
              sizes="(min-width: 1000px) 290px, 45vw"
              className={`${cadre} w-[48%] max-w-[290px] animate-flottement shadow-[0_-20px_80px_rgb(246_217_139/.25)]`}
            />
          )}
          {ecranSecondaire && (
            <Image
              src={ecranSecondaire}
              alt={altSecondaire ?? ""}
              width={360}
              height={718}
              sizes="(min-width: 1000px) 240px, 38vw"
              className={`${cadre} w-[40%] max-w-[240px] animate-flottement rounded-t-[30px] [animation-delay:-3.5s]`}
            />
          )}
        </div>
      </div>
    </section>
  );
}

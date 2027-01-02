import Image from "next/image";
import type { Evenement } from "@/lib/contenu";
import { Surtitre } from "@/components/ui";

const jour = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", ...options })
    .format(new Date(`${iso}T00:00:00Z`))
    .replace(/^1 /, "1er ");

/** « Du 8 au 14 mars 2027 », « Du 28 février au 2 mars 2027 » ou « 21 mars 2027 ». */
function periode({ debut, fin }: Evenement): string {
  const complet = { day: "numeric", month: "long", year: "numeric" } as const;
  if (debut === fin) return jour(debut, complet);
  if (debut.slice(0, 7) === fin.slice(0, 7)) return `Du ${jour(debut, { day: "numeric" })} au ${jour(fin, complet)}`;
  if (debut.slice(0, 4) === fin.slice(0, 4))
    return `Du ${jour(debut, { day: "numeric", month: "long" })} au ${jour(fin, complet)}`;
  return `Du ${jour(debut, complet)} au ${jour(fin, complet)}`;
}

/**
 * Une image déposée dans le back office est réduite par le back office lui-même (352 px, WebP) :
 * le site n'a pas à la retraiter. Une image locale passe par l'optimisation habituelle.
 */
const distante = (src: string) => src.startsWith("https://");
const vignette = (src: string) => (distante(src) ? `${src}?width=352&fit=inside&format=webp&quality=82` : src);

/** Les événements à venir. La rubrique disparaît quand l'agenda est vide. */
export function Agenda({ evenements }: { evenements: Evenement[] }) {
  if (evenements.length === 0) return null;
  return (
    <section id="agenda" className="mx-auto flex max-w-contenu flex-col gap-10 px-6 pb-[120px]">
      <div className="flex flex-col gap-3.5">
        <Surtitre>L’agenda</Surtitre>
        <h2 className="font-serif text-[clamp(44px,5.6vw,84px)] leading-none">
          Événements <span className="italic text-or">à venir</span>
        </h2>
      </div>
      <div className="flex flex-col border-b border-filet">
        {evenements.map((evenement) => (
          <div
            key={`${evenement.debut}-${evenement.titre}`}
            className={`flex flex-wrap gap-x-8 gap-y-3 border-t border-filet py-[26px] ${evenement.image ? "items-center" : "items-baseline"}`}
          >
            {evenement.image && (
              <span className="flex h-[104px] w-[176px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-filet bg-[#12131A] p-2.5">
                <Image
                  src={vignette(evenement.image)}
                  unoptimized={distante(evenement.image)}
                  alt={`Visuel de l’événement « ${evenement.titre} »`}
                  width={352}
                  height={208}
                  sizes="176px"
                  className="size-full object-contain"
                />
              </span>
            )}
            <span className="flex-[0_1_260px] text-[13px] font-extrabold uppercase tracking-[.16em] text-secondaire">
              {periode(evenement)}
            </span>
            <span className="flex flex-[1_1_300px] flex-col gap-2">
              <span className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">{evenement.titre}</span>
              {(evenement.lieu || evenement.description) && (
                <span className="max-w-[560px] text-[15.5px] leading-[1.65] text-secondaire">
                  {[evenement.lieu, evenement.description].filter(Boolean).join(" · ")}
                </span>
              )}
            </span>
            {evenement.lien && (
              <a
                href={evenement.lien}
                className="inline-flex min-h-11 items-center whitespace-nowrap font-bold text-or-clair underline-offset-4 hover:underline"
              >
                {evenement.libelleLien} →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

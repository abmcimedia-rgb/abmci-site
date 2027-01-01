/** Une série d'annonces. La série « masquée » n'existe que pour assurer la continuité de la boucle. */
function Serie({ elements, masquee = false }: { elements: string[]; masquee?: boolean }) {
  return (
    <>
      {elements.map((texte) => (
        <span
          key={texte}
          aria-hidden={masquee || undefined}
          className={`inline-flex items-center gap-7 whitespace-nowrap pr-7 font-serif text-[26px] motion-reduce:whitespace-normal ${
            masquee ? "motion-reduce:hidden" : ""
          }`}
        >
          <span>{texte}</span>
          <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-or" />
        </span>
      ))}
    </>
  );
}

/** Bandeau du programme, en boucle continue. Sans animation, il devient une simple liste qui passe à la ligne. */
export function BandeauDefilant({ elements }: { elements: string[] }) {
  return (
    <section aria-label="Nos rendez-vous en bref" className="overflow-hidden border-b border-filet-doux py-5">
      <div className="flex w-max animate-defilement motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-6">
        <Serie elements={elements} />
        <Serie elements={elements} masquee />
      </div>
    </section>
  );
}

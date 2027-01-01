import type { ReactNode } from "react";
import { couperAccent } from "@/lib/texte";

/** Ordre des sept couleurs : bleu, vert, noir, or, rouge, violet, bronze. */
const COULEURS = [
  "bg-colonne-1",
  "bg-colonne-2",
  "bg-colonne-3",
  "bg-colonne-4",
  "bg-colonne-5",
  "bg-colonne-6",
  "bg-colonne-7",
];

/** Le liseré aux sept couleurs, signature du site. */
export function Lisere({ epais = false }: { epais?: boolean }) {
  return (
    <div aria-hidden="true" className={`relative flex ${epais ? "h-2.5" : "h-1.5"}`}>
      {COULEURS.map((couleur) => (
        <span key={couleur} className={`flex-1 ${couleur}`} />
      ))}
    </div>
  );
}

/** Petite ligne en capitales dorées au-dessus d'un titre. */
export function Surtitre({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-extrabold uppercase tracking-[.24em] text-or-clair ${className}`}>{children}</p>
  );
}

/** Titre dont la fin est mise en valeur en italique doré. */
export function TexteAccent({
  texte,
  accent,
  classeAccent = "text-or",
}: {
  texte: string;
  accent?: string;
  classeAccent?: string;
}) {
  const parties = couperAccent(texte, accent);
  return (
    <>
      {parties.debut}
      <span className={`italic ${classeAccent}`}>{parties.accent}</span>
    </>
  );
}

/** Bouton doré en pilule. */
export function BoutonOr({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`fond-or inline-flex min-h-11 items-center rounded-full font-extrabold ${className}`}>
      {children}
    </a>
  );
}

/** Conteneur centré : 1240 px au plus, marges de 24 px. */
export function Conteneur({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-contenu px-6 ${className}`}>{children}</div>;
}

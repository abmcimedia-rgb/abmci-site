/** Les traités d'évangélisation, offerts en lecture et en téléchargement. Les fichiers sont dans `public/traites/`. */
export type Traite = {
  slug: string;
  titre: string;
  /** Fin du titre mise en valeur. */
  accent: string;
  resume: string;
  /** Verset ou message auquel le traité renvoie. */
  repere: string;
  pages: number;
  /** Taille du PDF, telle qu'on l'affiche. */
  poids: string;
};

export const TRAITES: Traite[] = [
  {
    slug: "je-ne-comprends-pas-ce-qui-m-arrive",
    titre: "Je ne comprends pas ce qui m’arrive",
    accent: "ce qui m’arrive",
    resume:
      "Pour celles et ceux qui traversent une saison difficile et ne comprennent plus ce qu’ils vivent : la douleur peut devenir une source de faveur.",
    repere: "À prolonger avec le message « Quand la douleur devient source de faveur ! »",
    pages: 6,
    poids: "1,1 Mo",
  },
  {
    slug: "garde-ton-coeur-pur",
    titre: "Garde ton cœur pur",
    accent: "cœur pur",
    resume:
      "Ce que la vie d’un homme devient prend sa source dans son cœur. Pourquoi et comment le garder plus que toute autre chose.",
    repere: "Proverbes 4:23 · à prolonger avec le message « Le combat du cœur ! »",
    pages: 6,
    poids: "4,2 Mo",
  },
  {
    slug: "le-combat-contre-le-peche",
    titre: "Le combat contre le péché",
    accent: "le péché",
    resume: "Un combat qui se mène dans trois dimensions, le corps, l’âme et l’esprit, et que le sang de Jésus permet de gagner.",
    repere: "1 Jean 1:7 · à prolonger avec le message « Le combat contre le péché ! »",
    pages: 6,
    poids: "3,5 Mo",
  },
];

export const AUTEUR_TRAITES = "Pasteur Alexandre Amazou";
export const MENTION_TRAITES = "© Les Messages Vie d’Alliance · octobre 2022 · Ne peut être vendu";

export const fichierPdf = (t: Traite) => `/traites/${t.slug}.pdf`;
export const imagePage = (t: Traite, page: number) => `/traites/${t.slug}-${page}.webp`;

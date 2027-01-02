import type { Metadata } from "next";
import Image from "next/image";
import { PageInterieure } from "@/components/layout/PageInterieure";
import { BoutonOr, Surtitre } from "@/components/ui";
import { chargerSite } from "@/lib/contenu";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Notre vision · Églises ABMCI",
  description:
    "Qui sont les Églises Alliance Biblique Missionnaire : leur vision, leurs objectifs, ce qu’elles croient et leur équipe dirigeante.",
  alternates: { canonical: "/vision" },
};

const VISION = [
  "L’enseignement de la Parole de Dieu avec exactitude et révélation, dans la droite ligne de la doctrine biblique.",
  "La restauration du Ministère de la Parole parmi les nations du monde.",
  "Le recentrage de l’enseignement biblique vrai au cœur des Églises.",
  "La formation des leaders et l’exercice du Ministère pour le bénéfice du corps de Christ, selon Matthieu 28:18-20 et Jean 21:17.",
];

const OBJECTIFS = [
  "Participer à leur épanouissement.",
  "Leur partager l’amour de Dieu.",
  "Leur partager le respect de l’autre et de sa dignité, conformément aux paroles de notre Seigneur Jésus-Christ.",
];

/** Texte doctrinal repris de la page historique : seules l'orthographe et la typographie ont été revues. */
const DOCTRINE = [
  {
    titre: "aux Saintes Écritures",
    texte:
      "Nous acceptons pleinement les écrits de l’Ancien et du Nouveau Testament comme Parole inhérente de Dieu, verbalement inspirée et par conséquent entièrement complète ; comme notre seule, infaillible et autoritaire ordonnance de foi et pratique.",
    references: "Psaumes 119:160 · Proverbes 30:5a · 2 Timothée 3:16-17 · 2 Pierre 1:19-21",
  },
  {
    titre: "en un seul vrai Dieu",
    texte:
      "Il est un être souverain, intelligent, spirituel et particulier, parfait, infini et éternel en son Être, sa Sainteté et son Amour, sa Sagesse et son Pouvoir, complètement séparé du monde au-dessus duquel il se trouve, omniprésent et détenteur de toutes choses. Il s’est révélé à nous comme Père, Fils et Saint-Esprit, trois personnes distinctes mais sans division de nature, d’essence ou d’être, chacune ayant un ministère distinct dans la relation de Dieu avec sa création et son peuple.",
    references: "Genèse 1:1 · Exode 15:11 · Psaumes 83:18 ; 139:7-9 · Matthieu 28:19 · Jean 10:30 ; 15:26",
  },
  {
    titre: "au Seigneur Jésus-Christ",
    texte:
      "Il est la seconde personne de la Trinité, la Parole éternelle et Fils de Dieu qui, sans changement aucun de sa Personne divine, est devenu homme par le miracle de la naissance virginale, demeurant à la fois véritable Dieu et véritable Homme, une personne avec deux natures. En tant qu’homme, il fut tenté en tous points comme nous, sans pour autant pécher. Agneau parfait de Dieu, il s’est donné en sacrifice sur la croix, portant ainsi les péchés du monde, et endura entièrement la sanction de la colère divine à notre place. Il sortit du tombeau dans un corps glorieux. En tant que Grand Sacrificateur, il monta aux cieux pour paraître devant la face de Dieu comme notre Avocat et Intercesseur.",
    references:
      "Jean 1:1-14 ; 3:16 · Matthieu 1:18-25 · Galates 4:4-5 · Philippiens 2:6-10 · 1 Corinthiens 15:3-7 · Hébreux 2:9, 14-16 · 1 Jean 2:1-2",
  },
  {
    titre: "au Saint-Esprit",
    texte:
      "Il est la troisième personne de la Trinité, l’Agent divin de par sa nature. Il convainc le monde de péché, de justice et de jugement. Il régénère, restaure, baptise, scelle et oint tous ceux qui deviennent enfants de Dieu par Christ ; plus encore, il donne la puissance, guide, enseigne, sanctifie et remplit les croyants qui se remettent à lui.",
    references: "Jean 3:5 ; 14:16-17, 26 ; 16:7-14 · Romains 8:9 · 1 Corinthiens 12:13 · 2 Corinthiens 3:18 · Éphésiens 1:13 ; 5:18",
  },
  {
    titre: "que tous les hommes sont par nature pécheurs et perdus",
    texte:
      "L’homme est la création directe de Dieu. L’homme devint une créature pécheresse, le père d’une race déchue qui est universellement pécheresse, à la fois dans sa nature et dans ses pratiques, ainsi séparé de la vie et de la famille de Dieu, étant sous le juste jugement et la colère de Dieu et n’ayant aucun moyen possible de salut.",
    references: "Genèse 1:27 ; 3:6 · Psaumes 51:5 · Romains 3:23 ; 5:12, 19 · Galates 3:11",
  },
  {
    titre: "en une vie sainte et aux bonnes œuvres",
    texte:
      "Non comme moyens de salut, mais comme preuves et fruits véritables. Ainsi, en tant que chrétiens, nous devons obéir à la parole de notre Seigneur, rechercher les choses d’en haut, marcher comme lui, accepter comme notre responsabilité solennelle le devoir et le privilège d’apporter l’Évangile à un monde perdu, nous remémorant qu’une vie chrétienne victorieuse et fructueuse est seulement possible pour ceux qui, par reconnaissance pour la miséricorde infinie et gracieuse de Dieu, se sont donnés entièrement à Christ.",
    references: "Éphésiens 2:10 · Romains 12:1-2 · Philippiens 2:16",
  },
  {
    titre: "en l’existence de Satan",
    texte:
      "Il fut originellement créé comme un être sain et parfait mais, à cause de l’orgueil et d’une mauvaise intention, se rebella contre Dieu, devenant ainsi complètement dépravé en caractère, grand adversaire de Dieu et de son peuple, chef de tous les mauvais anges et esprits méchants, le trompeur et dieu de ce monde. Ses pouvoirs sont vastes mais très limités par la volonté de Dieu, qui domine tous ses mauvais plans pour le bien. Il fut vaincu et jugé à la croix et, par conséquent, son jugement final est certain ; nous sommes capables de lui résister et de dominer seulement comme les armes de Dieu, par le sang de l’Agneau et à travers le pouvoir du Saint-Esprit.",
    references: "Ésaïe 14:12-15 · Éphésiens 6:12 · 1 Pierre 5:8 · 1 Jean 3:8 · Apocalypse 12:9-11 ; 20:10",
  },
  {
    titre: "à la seconde venue de Christ",
    texte:
      "À sa venue toujours imminente pour enlever son Église dans les airs, ce qui est notre espérance bénie. Il ressuscitera d’abord les morts, transformera les vivants et enlèvera son Église. Il exercera alors le juste jugement de Dieu sur les incrédules, descendra par la suite avec son Église et établira enfin son royaume glorieux et littéral sur les nations pendant mille ans.",
    references: "1 Thessaloniciens 4:13-18 · Jacques 5:8 · Hébreux 10:37 · Jude 14-15 · Apocalypse 19:11-16 ; 20:4-7",
  },
];

const titreSection = "font-serif text-[clamp(40px,5vw,68px)] leading-[1.02]";

export default async function Vision() {
  const site = await chargerSite();
  const sitePasteur = site.sites.find((s) => s.url.includes("alexandreamazou"));

  return (
    <PageInterieure actuelle="/vision">
      <header className="flex max-w-[900px] flex-col gap-6">
        <Surtitre>Qui sommes-nous</Surtitre>
        <h1 className="font-serif text-[clamp(56px,8vw,120px)] leading-[.95]">
          Notre <span className="italic text-or">vision</span>
        </h1>
        <p className="font-serif text-[clamp(22px,2.4vw,30px)] italic leading-[1.4]">
          Les Églises Alliance Biblique Missionnaire sont des Églises pentecôtistes à vocation missionnaire, issues du
          Ministère International Semence de Vie (International Seed of Life Ministries), fondé par le Pasteur Alexandre
          Amazou.
        </p>
        <p className="max-w-[720px] text-[17px] leading-[1.75] text-secondaire">
          Depuis août 2003, elles contribuent au bien-être des hommes et des femmes par l’Évangile de Jésus-Christ,
          enseigné avec vérité et dans le respect de la doctrine biblique.
        </p>
      </header>

      <section aria-labelledby="titre-vision" className="flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <Surtitre>La vision du Ministère</Surtitre>
          <h2 id="titre-vision" className={titreSection}>
            Quatre <span className="italic text-or">engagements</span>
          </h2>
        </div>
        <ol className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2">
          {VISION.map((point, index) => (
            <li key={point} className="flex flex-col gap-4 rounded-[24px] border border-filet p-7">
              <span aria-hidden="true" className="font-serif text-[52px] leading-none text-or">
                {index + 1}
              </span>
              <span className="text-[17px] leading-[1.7]">{point}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="titre-objectifs" className="flex flex-wrap gap-x-16 gap-y-8 rounded-[28px] bg-pastoral px-7 py-12 sm:px-12">
        <div className="flex flex-[1_1_320px] flex-col gap-3.5">
          <Surtitre>Nos objectifs</Surtitre>
          <h2 id="titre-objectifs" className={titreSection}>
            S’intéresser aux hommes <span className="italic text-or">et aux femmes</span>
          </h2>
        </div>
        <ul className="m-0 flex flex-[1_1_360px] list-none flex-col p-0">
          {OBJECTIFS.map((objectif) => (
            <li key={objectif} className="border-t border-white/15 py-5 text-[18px] leading-[1.6] text-pastoral-texte last:border-b">
              {objectif}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titre-doctrine" className="flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <Surtitre>Notre doctrine</Surtitre>
          <h2 id="titre-doctrine" className={titreSection}>
            Ce que nous <span className="italic text-or">croyons</span>
          </h2>
        </div>
        <div className="flex flex-col">
          {DOCTRINE.map((article) => (
            <article key={article.titre} className="flex flex-wrap gap-x-12 gap-y-4 border-t border-filet py-9 last:border-b">
              <h3 className="flex-[1_1_300px] font-serif text-[30px] leading-[1.15]">
                <span className="block pb-1.5 font-sans text-xs font-extrabold uppercase tracking-[.2em] text-or-clair">
                  Nous croyons
                </span>
                {article.titre}
              </h3>
              <div className="flex flex-[2_1_480px] flex-col gap-4">
                <p className="text-[16.5px] leading-[1.8] text-secondaire">{article.texte}</p>
                <p className="text-[13.5px] font-bold leading-[1.7] text-or-clair">{article.references}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="titre-equipe" className="flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <Surtitre>L’équipe dirigeante</Surtitre>
          <h2 id="titre-equipe" className={titreSection}>
            Un couple <span className="italic text-or">pastoral</span>
          </h2>
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <div className="flex-[1_1_320px]">
            <Image
              src={site.motDuPasteur.photo}
              alt={site.motDuPasteur.altPhoto}
              width={960}
              height={1200}
              sizes="(min-width: 1020px) 420px, 100vw"
              className="h-auto w-full rounded-[24px]"
            />
          </div>
          <div className="flex flex-[2_1_480px] flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-[36px] leading-[1.1]">Pasteur Alexandre Amazou</h3>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-or-clair">Président des Églises ABMCI</p>
              <p className="text-[16.5px] leading-[1.8] text-secondaire">
                Le Pasteur Alexandre Amazou a vu sa vie transformée à la suite d’un appel du Seigneur Jésus au ministère
                d’enseignement et de miracle, un ministère confirmé par des signes et des miracles lors d’enseignements
                et de séminaires, au plan national comme international. Il préside International Seed of Life Ministries
                et les Églises Alliance Biblique Missionnaire. Il est diplômé de l’Institut Supérieur d’Informatique
                Appliquée (ISIA), ingénieur en marketing et management.
              </p>
              {sitePasteur && (
                <a href={sitePasteur.url} className="inline-flex min-h-11 items-center font-bold text-or-clair underline-offset-4 hover:underline">
                  Lire sa biographie sur son site
                </a>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-[36px] leading-[1.1]">Pasteur Laurette Amazou</h3>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-or-clair">Vice-Présidente des Églises ABMCI</p>
              <p className="text-[16.5px] leading-[1.8] text-secondaire">
                Entrepreneure, coach et formatrice à l’Institut Biblique des Églises ABMCI, le Pasteur Laurette Amazou
                est l’initiatrice du programme international Femme d’Alliance. Titulaire d’un diplôme supérieur en
                management international, elle sert aux côtés de son époux, le Pasteur Alexandre Amazou.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-filet px-7 py-10 sm:px-12">
        <p className="max-w-[640px] font-serif text-[clamp(28px,3.2vw,40px)] leading-[1.15]">
          Vous cherchez une maison où grandir ? <span className="italic text-or">Faisons connaissance.</span>
        </p>
        <BoutonOr href="/nouveaux" className="px-8 py-[17px] text-[15px]">
          Je suis nouveau
        </BoutonOr>
      </section>
    </PageInterieure>
  );
}

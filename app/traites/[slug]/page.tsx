import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageInterieure } from "@/components/layout/PageInterieure";
import { BoutonOr, Surtitre, TexteAccent } from "@/components/ui";
import { AUTEUR_TRAITES, MENTION_TRAITES, TRAITES, fichierPdf, imagePage } from "@/lib/traites";

export const revalidate = 900;
export const dynamicParams = false;

export function generateStaticParams() {
  return TRAITES.map((traite) => ({ slug: traite.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const traite = TRAITES.find((t) => t.slug === slug);
  if (!traite) return {};
  return {
    title: `${traite.titre} · Traité d’évangélisation · Églises ABMCI`,
    description: traite.resume,
    alternates: { canonical: `/traites/${traite.slug}` },
    openGraph: { images: [imagePage(traite, 1)] },
  };
}

export default async function LectureTraite({ params }: Props) {
  const { slug } = await params;
  const traite = TRAITES.find((t) => t.slug === slug);
  if (!traite) notFound();
  const autres = TRAITES.filter((t) => t.slug !== traite.slug);

  const telecharger = (
    <a href={fichierPdf(traite)} download className="inline-flex min-h-11 items-center font-bold text-or-clair underline-offset-4 hover:underline">
      Télécharger le PDF
      <span className="pl-2 font-normal text-secondaire">· {traite.poids}</span>
    </a>
  );

  return (
    <PageInterieure actuelle="/traites">
      <header className="flex max-w-[900px] flex-col gap-5">
        <Surtitre>Traité d’évangélisation · {AUTEUR_TRAITES}</Surtitre>
        <h1 className="font-serif text-[clamp(44px,6.4vw,96px)] leading-[.98]">
          <TexteAccent texte={traite.titre} accent={traite.accent} />
        </h1>
        <p className="max-w-[720px] text-[17px] leading-[1.75] text-secondaire">{traite.resume}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {telecharger}
          <Link href="/traites" className="inline-flex min-h-11 items-center text-secondaire underline-offset-4 hover:text-clair hover:underline">
            Tous les traités
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-5">
        {Array.from({ length: traite.pages }, (_, index) => (
          <Image
            key={index}
            src={imagePage(traite, index + 1)}
            alt={`Page ${index + 1} sur ${traite.pages} du traité « ${traite.titre} »`}
            width={1200}
            height={1699}
            sizes="(min-width: 868px) 820px, 100vw"
            priority={index === 0}
            className="h-auto w-full rounded-[10px]"
          />
        ))}
        <p className="pt-2 text-center text-[13.5px] text-secondaire">{MENTION_TRAITES}</p>
      </div>

      <section className="flex flex-col gap-7">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-pastoral px-7 py-9 sm:px-10">
          <p className="max-w-[560px] font-serif text-[clamp(26px,3vw,36px)] leading-[1.15]">
            Ce message vous a parlé ? <span className="italic text-or">Nous serions heureux de vous accueillir.</span>
          </p>
          <BoutonOr href="/nouveaux" className="px-8 py-[17px] text-[15px]">
            Prendre contact
          </BoutonOr>
        </div>
        <div className="flex flex-col gap-1">
          <Surtitre className="pb-2">À lire aussi</Surtitre>
          {autres.map((autre) => (
            <a key={autre.slug} href={`/traites/${autre.slug}`} className="border-t border-filet py-5 font-serif text-[30px] leading-[1.1] last:border-b hover:text-or-clair">
              {autre.titre}
            </a>
          ))}
        </div>
      </section>
    </PageInterieure>
  );
}

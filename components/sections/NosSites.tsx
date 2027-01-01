import type { Site } from "@/lib/contenu";
import { Surtitre } from "@/components/ui";

/** Les autres sites de l'écosystème : librairie, site du pasteur. */
export function NosSites({ sites }: { sites: Site["sites"] }) {
  if (sites.length === 0) return null;
  return (
    <section id="sites" className="mx-auto flex max-w-contenu flex-col gap-10 px-6 pt-[120px]">
      <div className="flex flex-col gap-3.5">
        <Surtitre>Autour de l’église</Surtitre>
        <h2 className="font-serif text-[clamp(44px,5.6vw,84px)] leading-none">
          Aller <span className="italic text-or">plus loin</span>
        </h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {sites.map((site) => (
          <a
            key={site.url}
            href={site.url}
            className="group flex flex-col gap-4 rounded-[32px] border border-or-clair/30 bg-[#0B0C12] p-[clamp(24px,3vw,40px)] transition-colors hover:border-or-clair/70"
          >
            <span className="text-xs font-extrabold uppercase tracking-[.16em] text-secondaire">{site.surtitre}</span>
            <span className="font-serif text-[clamp(32px,3.4vw,46px)] leading-[1.05]">{site.nom}</span>
            <span className="leading-[1.65] text-secondaire">{site.description}</span>
            <span className="mt-auto pt-3 font-bold text-or-clair underline-offset-4 group-hover:underline">
              {site.libelleLien} →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

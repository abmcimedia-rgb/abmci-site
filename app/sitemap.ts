import type { MetadataRoute } from "next";
import { urlDuSite } from "@/lib/site";
import { TRAITES } from "@/lib/traites";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${urlDuSite()}/`, changeFrequency: "daily", priority: 1 },
    { url: `${urlDuSite()}/nouveaux`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${urlDuSite()}/vision`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${urlDuSite()}/ministeres`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${urlDuSite()}/traites`, changeFrequency: "yearly", priority: 0.7 },
    ...TRAITES.map((t) => ({ url: `${urlDuSite()}/traites/${t.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}

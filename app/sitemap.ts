import type { MetadataRoute } from "next";
import { urlDuSite } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${urlDuSite()}/`, changeFrequency: "daily", priority: 1 }];
}

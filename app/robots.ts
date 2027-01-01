import type { MetadataRoute } from "next";
import { estIndexable, urlDuSite } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!estIndexable()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${urlDuSite()}/sitemap.xml` };
}

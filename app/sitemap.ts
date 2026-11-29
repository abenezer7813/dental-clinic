import type { MetadataRoute } from "next";
import { pages } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).flatMap((path) => {
    const languages = { en: site.url + path, am: `${site.url}/am${path}` };
    return [languages.en, languages.am].map((url) => ({ url, alternates: { languages } }));
  });
}

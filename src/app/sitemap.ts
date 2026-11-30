import type { MetadataRoute } from "next";
import { LOCALE_PATHS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(LOCALE_PATHS).map(([locale, p]) => [locale, SITE_URL + p]),
  );

  return Object.values(LOCALE_PATHS).map((p) => ({
    url: SITE_URL + p,
    alternates: { languages },
  }));
}

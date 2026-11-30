import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LOCALE_PATHS, SITE_NAME, SITE_URL } from "@/lib/site";

const OG_LOCALES: Record<Locale, string> = { en: "en_US", ru: "ru_RU" };

// src/app/opengraph-image.jpg is served at this path. Set explicitly because
// the openGraph / twitter objects below replace the ones from parent segments.
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630 };

export async function localeMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: LOCALE_PATHS[locale],
      languages: { ...LOCALE_PATHS, "x-default": LOCALE_PATHS.en },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: LOCALE_PATHS[locale],
      locale: OG_LOCALES[locale],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LOCALE_PATHS, ORGANIZER, SITE_URL } from "@/lib/site";

// schema.org Event markup built from the same messages the page renders, so
// changing the event texts in messages/*.json updates it too. No dates on
// purpose: they only exist as display text ("December 4").
export default async function EventJsonLd({ locale }: { locale: Locale }) {
  const meta = await getTranslations({ locale, namespace: "Metadata" });
  const place = await getTranslations({ locale, namespace: "DatesLocation" });

  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: meta("title"),
    description: meta("description"),
    url: `${SITE_URL}${LOCALE_PATHS[locale]}`,
    inLanguage: locale,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: place("venueName"),
      address: place("city"),
    },
    organizer: {
      "@type": "Organization",
      name: ORGANIZER.name,
      url: ORGANIZER.url,
    },
  };

  return (
    <script
      type="application/ld+json"
      // "<" escaped so message text can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

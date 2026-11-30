import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

const VENUE_MAP_URL = "https://maps.app.goo.gl/VJwMyDgULrrHRWrU8";

// Google map pinned to the venue's coordinates (UTB Muras United Indoor Arena, Bishkek). `hl` sets
// the map's label language, so it follows the site locale.
const VENUE_COORDS = "42.8260361,74.5272173";
const getMapEmbedUrl = (locale: Locale) =>
  `https://www.google.com/maps?q=${VENUE_COORDS}&z=16&hl=${locale}&output=embed`;

function InfoItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="s4">{label}</p>
      <div className="flex flex-col gap-0.5 text-black">{children}</div>
    </div>
  );
}

export default async function DatesLocationSection({
  locale,
}: {
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "DatesLocation" });

  return (
    <section id="dates-location" className="bg-gray-background">
      <SpacerLarge />
      <PaddingGlobal>
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-10 lg:h-[20.375rem] lg:justify-between">
            <h2 className="font-display text-[3rem] font-bold uppercase leading-none text-black lg:text-[3.75rem]">
              {t("heading")}
            </h2>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10">
              <InfoItem label={t("venueLabel")}>
                <a
                  href={VENUE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h7 max-w-40 cursor-pointer underline"
                >
                  {t("venueName")}
                </a>
              </InfoItem>

              <InfoItem label={t("cityLabel")}>
                <p className="h7 max-w-24">{t("city")}</p>
              </InfoItem>

              <InfoItem label={t("day1Label")}>
                <p className="h7">{t("day1Date")}</p>
                <p className="h7">{t("day1Time")}</p>
                <p className="h7">{t("day1stage")}</p>
              </InfoItem>

              <InfoItem label={t("day2Label")}>
                <p className="h7">{t("day2Date")}</p>
                <p className="h7">{t("day2Time")}</p>
                <p className="h7">{t("day2stage")}</p>
              </InfoItem>
            </div>
          </div>

          <div className="aspect-square w-full overflow-hidden lg:aspect-auto lg:h-[20.375rem]">
            <iframe
              src={getMapEmbedUrl(locale)}
              className="size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("mapTitle")}
            />
          </div>
        </div>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

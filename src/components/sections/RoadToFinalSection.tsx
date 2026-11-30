import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import ContainerLarge from "@/components/common/ContainerLarge";
import SpacerLarge from "@/components/common/SpacerLarge";
import TakePartCta from "@/components/UI/TakePartCta";

const ROAD_MAP_IMAGE: Record<Locale, { desktop: string; mobile: string }> = {
  en: { desktop: "/road-map-en.svg", mobile: "/road-map-mob-en.svg" },
  ru: { desktop: "/road-map-ru.svg", mobile: "/road-map-mob-ru.svg" },
};

type RoadToFinalItem = {
  title: string;
  description: string;
};

function ListItem({
  index,
  item,
  cta,
  isLast,
}: {
  index: number;
  item: RoadToFinalItem;
  cta?: string;
  isLast: boolean;
}) {
  const isFirst = index === 0;
  const numberColor = isFirst ? "text-black/60" : "text-white/60";
  const titleColor = isFirst ? "text-black" : "text-white";
  const descriptionColor = isFirst ? "text-black" : "text-white/80";

  const rowBorder = isFirst
    ? ""
    : `border-t border-white/10 ${isLast ? "border-b" : ""}`;

  return (
    <div className={`relative flex items-stretch ${isFirst ? "bg-white" : ""}`}>
      <div
        className={`grid flex-1 grid-cols-[auto_1fr] items-start gap-x-6 gap-y-1 px-3.5 py-6 md:px-6 md:py-7 lg:grid-cols-[auto_1fr_1fr] lg:items-center lg:gap-6 lg:pr-48 ${rowBorder}`}
      >
        <span
          className={`s4 row-span-2 self-center lg:row-span-1 ${numberColor}`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className={`s1 font-medium ${titleColor}`}>{item.title}</p>
        <p className={`s4 ${descriptionColor}`}>{item.description}</p>
      </div>

      {isFirst && cta && (
        <TakePartCta className="lg:absolute lg:inset-y-0 lg:right-0">
          {cta}
        </TakePartCta>
      )}
    </div>
  );
}

export default async function RoadToFinalSection({
  locale,
}: {
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "RoadToFinal" });
  const items = t.raw("items") as RoadToFinalItem[];

  return (
    <section id="road-to-final" className="bg-dark-blue">
      <SpacerLarge />
      <PaddingGlobal>
        <ContainerLarge>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <h2 className="font-display md:max-w-[22.3125rem] text-[3rem] font-bold uppercase leading-none text-white lg:text-[3.75rem] whitespace-pre-line">
              {t("heading")}
            </h2>
            <p className="s3 md:max-w-md text-white">{t("intro")}</p>
          </div>

          <div className="mt-8 md:mt-16">
            {items.map((item, index) => (
              <ListItem
                key={item.title}
                index={index}
                item={item}
                cta={t("cta")}
                isLast={index === items.length - 1}
              />
            ))}
          </div>

          <div className="mt-16">
            <Image
              src={ROAD_MAP_IMAGE[locale].mobile}
              alt={t("mapAlt")}
              width={398}
              height={363}
              className="h-auto w-full lg:hidden"
            />
            <Image
              src={ROAD_MAP_IMAGE[locale].desktop}
              alt={t("mapAlt")}
              width={1130}
              height={460}
              className="hidden h-auto w-full lg:block"
            />
          </div>
        </ContainerLarge>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

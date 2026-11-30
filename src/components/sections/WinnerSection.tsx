import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import ContainerLarge from "@/components/common/ContainerLarge";
import SpacerLarge from "@/components/common/SpacerLarge";
import TakePartCta from "@/components/UI/TakePartCta";

type StatData = {
  prefix?: string;
  value: string;
  caption: string;
};

type CardData = {
  title: string;
  caption: string;
};

function StatItem({ prefix, value, caption }: StatData) {
  return (
    <div className="flex flex-1 flex-col items-start text-black">
      <p className="flex items-baseline gap-1">
        {prefix && <span className="s3">{prefix}</span>}
        <span className="h3">{value}</span>
      </p>
      <p className="s3">{caption}</p>
    </div>
  );
}

function TripCard({
  image,
  title,
  caption,
}: {
  image: React.ReactNode;
  title: string;
  caption: string;
}) {
  return (
    <div className="flex flex-col gap-4 bg-white p-2">
      <div className="relative aspect-[362/161] w-full overflow-hidden">
        {image}
      </div>
      <div className="flex flex-col items-start text-black">
        <h3 className="h5">{title}</h3>
        <p className="s4 text-black/80">{caption}</p>
      </div>
    </div>
  );
}

export default async function WinnerSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Winners" });
  const stats = t.raw("stats") as StatData[];
  const cards = t.raw("cards") as CardData[];

  return (
    <section id="dubai-trip" className="bg-gray-background">
      <SpacerLarge />
      <PaddingGlobal>
        <ContainerLarge>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-x-20">
            <div className="flex flex-col gap-10 lg:sticky lg:top-15 md:max-w-[26rem] md:min-w-[20rem]">
              <div className="flex  flex-col gap-4">
                <h2 className="font-display text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
                  {t("heading")}
                </h2>
                <p className="s2 leading-normal text-black">{t("intro")}</p>
              </div>

              <div className="flex gap-7">
                {stats.map((stat) => (
                  <StatItem key={stat.caption} {...stat} />
                ))}
              </div>

              <TakePartCta className="hidden h-[3.125rem] w-full lg:flex">
                {t("cta")}
              </TakePartCta>
            </div>

            <div className="flex flex-col gap-2 lg:min-w-[30rem] lg:max-w-[43.203125rem] lg:flex-1">
              <TripCard
                image={
                  <Image
                    src="/images/dubai-pool.avif"
                    alt={cards[0].title}
                    fill
                    className="object-cover"
                  />
                }
                {...cards[0]}
              />
              <TripCard
                image={
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(-49.3deg, rgb(147, 195, 207) 12.68%, rgb(0, 133, 159) 93.5%)",
                    }}
                  >
                    <Image
                      src="/images/dubai-trophy.avif"
                      alt={cards[1].title}
                      fill
                      className="object-cover"
                    />
                  </div>
                }
                {...cards[1]}
              />
              <TripCard
                image={
                  <Image
                    src="/images/dubai-market.avif"
                    alt={cards[2].title}
                    fill
                    className="object-cover"
                  />
                }
                {...cards[2]}
              />
              <TripCard
                image={
                  <Image
                    src="/images/dubai-expo.avif"
                    alt={cards[3].title}
                    fill
                    className="object-cover"
                  />
                }
                {...cards[3]}
              />
            </div>

            <TakePartCta className="h-[3.125rem] w-full lg:hidden">
              {t("cta")}
            </TakePartCta>
          </div>
        </ContainerLarge>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

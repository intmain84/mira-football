import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

type StatCardData = {
  prefix: string;
  value: string;
  caption: string;
};

function StatCard({ prefix, value, caption }: StatCardData) {
  return (
    <div className="flex h-full min-h-0 flex-col justify-between gap-6 bg-gray-background p-6">
      <p className="flex items-baseline text-black">
        {prefix && <span className="h7">{prefix}</span>}
        <span className="font-display text-[clamp(3.75rem,2.9517rem+2.97vw,5.625rem)] font-bold uppercase leading-none">
          {value}
        </span>
      </p>
      <p className="s3 text-black">{caption}</p>
    </div>
  );
}

function FormatImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[398/204] w-full overflow-hidden bg-gradient-to-b from-[#4584cb] to-[#a1c3eb] lg:aspect-[552/230]">
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}

function FormatText({
  heading,
  description,
  link,
}: {
  heading: React.ReactNode;
  description: string;
  link?: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col items-start justify-between gap-4">
      <div className="flex flex-col items-start">
        <h3 className="font-display text-[clamp(2rem,1.7871rem+0.792vw,2.5rem)] font-bold uppercase leading-[1.1] text-black">
          {heading}
        </h3>
        <p className="s3 text-black">{description}</p>
      </div>
      {link}
    </div>
  );
}

export default async function TournamentFormatSection({
  locale,
}: {
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "TournamentFormat" });
  const cards = t.raw("cards") as StatCardData[];

  return (
    <section id="format">
      <SpacerLarge />
      <PaddingGlobal>
        <h2 className="font-display text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
          {t("heading")}
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-x-4 lg:mt-10 lg:grid-cols-[1fr_1fr_2.3fr_1.5fr] lg:gap-6">
          <div className="lg:col-start-1 lg:row-start-2 lg:min-h-0">
            <StatCard {...cards[0]} />
          </div>
          <div className="lg:col-start-2 lg:row-start-2 lg:min-h-0">
            <StatCard {...cards[1]} />
          </div>
          <div className="mt-4 lg:col-start-1 lg:row-start-3 lg:mt-0 lg:min-h-0">
            <StatCard {...cards[2]} />
          </div>
          <div className="mt-4 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:min-h-0">
            <StatCard {...cards[3]} />
          </div>

          <div className="col-span-2 mt-6 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:mt-0">
            <FormatImage
              src="/images/format-agencies.avif"
              alt={t("agenciesHeading")}
            />
          </div>
          <div className="col-span-2 mt-4 lg:col-span-1 lg:col-start-4 lg:row-start-2 lg:mt-0">
            <FormatText
              heading={t("agenciesHeading")}
              description={t("agenciesDescription")}
            />
          </div>

          <div className="col-span-2 mt-6 lg:col-span-1 lg:col-start-3 lg:row-start-3 lg:mt-0">
            <FormatImage
              src="/images/format-mira.avif"
              alt={t.raw("miraHeading").replace(/<\/?highlight>/g, "")}
            />
          </div>
          <div className="col-span-2 mt-4 lg:col-span-1 lg:col-start-4 lg:row-start-3 lg:mt-0">
            <FormatText
              heading={t.rich("miraHeading", {
                highlight: (chunks) => (
                  <span className="text-green">{chunks}</span>
                ),
              })}
              description={t("miraDescription")}
              link={
                <a
                  href="https://mira.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="s3 cursor-pointer text-black underline"
                >
                  {t("miraLink")}
                </a>
              }
            />
          </div>
        </div>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

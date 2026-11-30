import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import TakePartCta from "@/components/UI/TakePartCta";
import SpacerLarge from "../common/SpacerLarge";

export default async function JoinCtaSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "JoinCta" });

  return (
    <section id="join" className="bg-gray-background">
      <div className="p-4 lg:px-6 lg:py-0">
        <div className="flex flex-col lg:grid lg:grid-cols-2">
          <div className="relative aspect-[337/296] w-full lg:aspect-auto">
            <Image
              src="/images/join-cta.avif"
              alt={t("imageAlt")}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-center justify-center gap-8 bg-white p-6 text-center lg:p-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-[2.5rem] leading-none font-bold uppercase text-black lg:text-[3.75rem]">
                {t("heading")}
              </h2>
              <p className="s3 text-black/70">{t("description")}</p>
            </div>

            <div className="flex w-full flex-col items-center gap-2">
              <TakePartCta className="h-[3.125rem] w-full">
                {t("cta")}
              </TakePartCta>
              <p className="s4 text-black/50">
                {t("disclaimerBefore")}
                <a href="#privacy" className="cursor-pointer underline">
                  {t("privacyPolicy")}
                </a>
                {t("disclaimerAnd")}
                <a href="#terms" className="cursor-pointer underline">
                  {t("termsOfUse")}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <SpacerLarge />
    </section>
  );
}

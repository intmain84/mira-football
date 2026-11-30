import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import TakePartCta from "@/components/UI/TakePartCta";

export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });

  return (
    <footer id="contacts" className="bg-dark-blue text-white">
      <PaddingGlobal>
        <div className="flex flex-col gap-10 pt-16 lg:flex-row lg:items-stretch lg:gap-6 lg:pt-22">
          <div className="flex flex-col gap-8 lg:flex-1 lg:justify-between">
            <h2 className="font-display text-[3rem] leading-none font-bold uppercase lg:text-[3.75rem]">
              {t("contactHeading")}
            </h2>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="s3">{t("contactName")}</p>
                <p className="s4 opacity-80">{t("contactTitle")}</p>
              </div>

              <div className="flex gap-16 lg:gap-4">
                <div className="flex flex-col gap-2">
                  <p className="s4 text-[#bfbfc7]">{t("emailLabel")}</p>
                  <a
                    href={`mailto:${t("email")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="s4 cursor-pointer underline"
                  >
                    {t("email")}
                  </a>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="s4 text-[#bfbfc7]">{t("whatsappLabel")}</p>
                  <p className="s4">{t("whatsapp")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[2.375rem] border border-white/20 p-6 lg:flex-1 lg:gap-0 lg:p-0">
            <div className="flex flex-col gap-4 lg:gap-6 lg:px-12 lg:py-8">
              <h3 className="h6">{t("ctaHeading")}</h3>
              <p className="text-sm opacity-70 lg:text-base">
                {t("ctaDescription")}
              </p>
            </div>
            <TakePartCta className="w-full">{t("cta")}</TakePartCta>
          </div>
        </div>

        <div className="mt-16 lg:border-t lg:border-white/20 lg:mt-[5.5rem]" />

        <div className="pt-6 pb-6 lg:pt-10">
          <Image
            src="/images/mira-football-tournament-wordmark.svg"
            alt="Mira Football Tournament"
            width={1360}
            height={112}
            className="h-auto w-full"
          />
        </div>

        <p className="s4 pb-4 text-center opacity-50 lg:hidden">
          {t("organizedBy")}{" "}
          <a
            href="https://mira.ae/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer underline"
          >
            {t("organizer")}
          </a>
        </p>

        <div className="flex flex-row items-center justify-between gap-2 pt-4 mb-8 text-left opacity-50">
          <p className="s4">{t("copyright")}</p>

          <div className="s4 flex items-center gap-2">
            <a href="#privacy" className="cursor-pointer">
              {t("privacy")}
            </a>
            <span aria-hidden="true">·</span>
            <a href="#terms" className="cursor-pointer">
              {t("terms")}
            </a>
            <span aria-hidden="true">·</span>
            <a href="#contacts" className="cursor-pointer">
              {t("contacts")}
            </a>
          </div>

          <p className="s4 hidden lg:block">
            {t("organizedBy")}{" "}
            <a
              href="https://mira.ae/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer underline"
            >
              {t("organizer")}
            </a>
          </p>
        </div>
      </PaddingGlobal>
    </footer>
  );
}

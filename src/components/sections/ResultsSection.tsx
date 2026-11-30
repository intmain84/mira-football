"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";
import { useFadeTabs } from "@/hooks/useFadeTabs";

// To add a country: add it under Results.countries.<code> in both messages
// files (label + gold/silver/bronze name and scores) and list its code here.
const COUNTRY_CODES = ["uz", "az", "kz"];

// Listed in place order (1st, 2nd, 3rd), which is the mobile order.
// Desktop reorders to 2nd / 1st / 3rd via desktopOrder.
const BALLS = [
  {
    id: "gold",
    src: "/images/results/ball-gold.avif",
    badge: "bg-[#f0c868] text-dark-blue",
    desktopOrder: "lg:order-2",
  },
  {
    id: "silver",
    src: "/images/results/ball-silver.avif",
    badge: "bg-[#e2e3e6] text-dark-blue",
    desktopOrder: "lg:order-1",
  },
  {
    id: "bronze",
    src: "/images/results/ball-bronze.avif",
    badge: "bg-[#8f6641] text-white",
    desktopOrder: "lg:order-3",
  },
] as const;

export default function ResultsSection() {
  const t = useTranslations("Results");
  const { activeCode, displayedCode, isVisible, selectTab } = useFadeTabs(
    COUNTRY_CODES[0],
  );

  return (
    <section className="bg-gray-background">
      <PaddingGlobal>
        <div className="flex flex-col items-start gap-4">
          <h2 className="font-display text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
            {t("heading")}
          </h2>

          <div className="flex items-center">
            {COUNTRY_CODES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => selectTab(code)}
                className={`s4-caps cursor-pointer border bg-white px-3.25 py-2.25 text-black transition-colors duration-300 ${
                  code === activeCode ? "border-green" : "border-transparent"
                }`}
              >
                {t(`countries.${code}.label`)}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-8 flex flex-col gap-6 transition-opacity duration-200 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-6 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {BALLS.map((ball) => {
            const { id } = ball;
            const name = t(`countries.${displayedCode}.${id}.name`);
            return (
              <div
                key={id}
                className={`flex items-center gap-6 sm:gap-12.25 lg:flex-col lg:gap-12 ${ball.desktopOrder}`}
              >
                <div className="relative size-[clamp(6.5rem,38vw,9.875rem)] shrink-0 cursor-pointer transition-transform duration-300 ease-in-out hover:rotate-15 hover:scale-[1.1] lg:size-84.5">
                  <Image
                    src={ball.src}
                    alt={name}
                    fill
                    sizes="(min-width: 1024px) 338px, 158px"
                    className="object-contain"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-3 lg:flex-none lg:items-center lg:gap-3">
                  <div className="flex flex-col items-start gap-1 text-dark-blue lg:items-center lg:gap-0.75 lg:text-center">
                    <p className="font-display text-[2rem] font-bold uppercase leading-[1.16] lg:text-[3.375rem] lg:leading-none">
                      {name}
                    </p>
                    {/* <p className="h7">
                      {t(`countries.${displayedCode}.${id}.scores`)}
                    </p> */}
                  </div>
                  <span className={`s2 px-3 py-1.5 ${ball.badge}`}>
                    {t(`places.${id}`)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

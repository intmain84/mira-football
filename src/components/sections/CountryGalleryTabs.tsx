"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import SliderArrows from "@/components/UI/SliderArrows";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";
import { useFadeTabs } from "@/hooks/useFadeTabs";

type CountryImage = {
  src: string;
};

export type Country = {
  code: string;
  images: CountryImage[];
};

const SCROLL_GAP_PX = 24;
const SLIDE_SHELL_CLASSES =
  "relative aspect-[374/320] w-[90.34%] shrink-0 overflow-hidden lg:aspect-[1129/564] lg:w-[80.19%]";

export default function CountryGalleryTabs({
  countries,
}: {
  countries: Country[];
}) {
  const t = useTranslations("CountryGallery");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { activeCode, displayedCode, isVisible, selectTab } = useFadeTabs(
    countries[0].code,
    () => scrollRef.current?.scrollTo({ left: 0 }),
  );

  const displayedCountry =
    countries.find((country) => country.code === displayedCode) ?? countries[0];

  const scrollByOneSlide = (direction: 1 | -1) => {
    const container = scrollRef.current;
    if (!container) return;
    const firstSlide = container.firstElementChild as HTMLElement | null;
    const slideWidth =
      firstSlide?.getBoundingClientRect().width ?? container.clientWidth;
    container.scrollBy({
      left: direction * (slideWidth + SCROLL_GAP_PX),
      behavior: "smooth",
    });
  };

  return (
    <section id="gallery" className="bg-gray-background">
      <PaddingGlobal>
        <div className="flex items-end justify-between">
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-display text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
              {t("heading")}
            </h2>

            <div className="flex items-center">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => selectTab(country.code)}
                  className={`s4-caps cursor-pointer border bg-white px-[0.8125rem] py-[0.5625rem] text-black transition-colors duration-300 ${
                    country.code === activeCode
                      ? "border-green"
                      : "border-transparent"
                  }`}
                >
                  {t(`countries.${country.code}`)}
                </button>
              ))}
            </div>
          </div>

          <SliderArrows
            onPrev={() => scrollByOneSlide(-1)}
            onNext={() => scrollByOneSlide(1)}
            prevLabel={t("prev")}
            nextLabel={t("next")}
          />
        </div>
      </PaddingGlobal>

      <div
        ref={scrollRef}
        className={`mt-6 flex gap-4 overflow-x-auto px-4 transition-opacity duration-200 [scrollbar-width:none] md:px-8 lg:mt-8 lg:gap-6 lg:px-8 [&::-webkit-scrollbar]:hidden ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {displayedCountry.images.map((image, index) => (
          <div key={image.src} className={SLIDE_SHELL_CLASSES}>
            <Image
              src={image.src}
              alt={t("imageAlt", {
                country: t(`countries.${displayedCode}`),
                index: index + 1,
              })}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <SpacerLarge />
    </section>
  );
}

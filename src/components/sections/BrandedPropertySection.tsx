"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import SliderArrows from "@/components/UI/SliderArrows";
import ArrowUpRightIcon from "@/components/UI/icons/ArrowUpRightIcon";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

type ProjectData = {
  slug: string;
};

// To add a project: add a translation under MiraProjects.projects.<slug>
// (title, subtitle, description, link) in both messages files, drop the
// image at public/images/projects/<slug>.avif, then add an entry here.
const PROJECTS: ProjectData[] = [
  { slug: "mira-villas-bentley" },
  { slug: "trussardi-phase-1" },
  { slug: "trussardi-phase-2" },
  { slug: "post-hotel-elie-saab" },
  { slug: "richmond-district" },
  { slug: "gianfranco-ferre" },
  { slug: "abu-dhabi-mira-hills" },
  { slug: "mira-coral-bay" },
  { slug: "mira-verde" },
  { slug: "trussardi-mira-verde" },
  // { slug: "tashkent-golf-estate" },
  { slug: "mira-ocean-estates" },
];

const SCROLL_GAP_PX = 20;

function ProjectCard({
  slug,
  href,
  title,
  subtitle,
  description,
}: ProjectData & {
  href: string;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-[21.3125rem] shrink-0 cursor-pointer flex-col gap-4 lg:w-[27.0625rem]"
    >
      <div className="relative aspect-[433/281] w-full overflow-hidden bg-gray-background">
        <Image
          src={`/images/projects/${slug}.avif`}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute right-0 bottom-0 flex size-[2.125rem] items-center justify-center bg-green opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRightIcon className="size-4 text-black" />
        </div>
      </div>

      <div className="flex flex-col gap-4 text-black">
        <div className="flex flex-col gap-2">
          <h3 className="h6">{title}</h3>
          <p className="s3">{subtitle}</p>
        </div>
        <p className="s3 text-black/70">{description}</p>
      </div>
    </a>
  );
}

export default function BrandedPropertySection() {
  const t = useTranslations("MiraProjects");
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByOneCard = (direction: 1 | -1) => {
    const container = scrollRef.current;
    if (!container) return;
    const firstCard = container.querySelector("a") as HTMLElement | null;
    const cardWidth =
      firstCard?.getBoundingClientRect().width ?? container.clientWidth;
    container.scrollBy({
      left: direction * (cardWidth + SCROLL_GAP_PX),
      behavior: "smooth",
    });
  };

  return (
    <section id="mira-projects" className="bg-gray-background">
      <SpacerLarge />
      <PaddingGlobal>
        <div className="flex flex-col items-start gap-8 lg:mx-auto lg:max-w-[37rem] lg:items-center lg:gap-12">
          <Image
            src="/images/mira-logotype.svg"
            alt="Mira Developments"
            width={156}
            height={42}
          />

          <div className="flex flex-col items-start gap-6 lg:items-center lg:gap-8">
            <div className="flex flex-col items-start gap-4 lg:items-center">
              <h2 className="font-display whitespace-pre-line text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black lg:text-center">
                {t("heading")}
              </h2>
              <p className="s2 leading-normal text-black lg:text-center">
                {t("description")}
              </p>
            </div>

            <a
              href="https://mira.ae/"
              rel="noopener noreferrer"
              target="_blank"
              className="flex h-[3.125rem] w-full cursor-pointer items-center justify-center bg-green px-8 py-4 text-base font-medium uppercase text-black transition-colors duration-300 hover:bg-green-light lg:w-auto"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      </PaddingGlobal>

      <div className="mt-[2.5625rem] lg:mt-12">
        <div
          ref={scrollRef}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="ml-4 flex w-fit gap-5 bg-white p-4 md:ml-8 lg:ml-8">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.slug}
                {...project}
                href={t(`projects.${project.slug}.link`)}
                title={t(`projects.${project.slug}.title`)}
                subtitle={t(`projects.${project.slug}.subtitle`)}
                description={t(`projects.${project.slug}.description`)}
              />
            ))}
          </div>
        </div>

        <SliderArrows
          className="mt-4 justify-end pr-4 lg:pr-8"
          onPrev={() => scrollByOneCard(-1)}
          onNext={() => scrollByOneCard(1)}
          prevLabel={t("prev")}
          nextLabel={t("next")}
        />
      </div>

      <SpacerLarge />
    </section>
  );
}

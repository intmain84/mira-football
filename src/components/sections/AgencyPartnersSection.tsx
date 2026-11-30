import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

type CardData = {
  tag: string;
  title: string;
  description: string;
};

// Desktop columns follow the same left-to-right order as the translation
// data — no reflow needed, just a top border between stacked mobile cards
// and a left border between desktop columns (first column has none).
const CARD_CLASSES = [
  "",
  "border-t lg:border-t-0 lg:border-l",
  "border-t lg:border-t-0 lg:border-l",
  "border-t lg:border-t-0 lg:border-l",
];

function PartnerCard({
  tag,
  title,
  description,
  index,
}: CardData & { index: number }) {
  return (
    <div
      className={`flex flex-col justify-between gap-3 border-stroke bg-gray-background px-[1.625rem] py-[1.875rem] lg:gap-14 ${CARD_CLASSES[index]}`}
    >
      <div className="flex flex-col gap-3">
        <p className="text-[0.625rem] leading-4 tracking-[0.1rem] text-black uppercase">
          {tag}
        </p>
        <h3 className="font-display text-[2rem] leading-[1.16] font-bold text-black uppercase lg:text-[2.5rem] lg:leading-none">
          {title}
        </h3>
      </div>
      <p className="s2 leading-[1.2] text-black">{description}</p>
    </div>
  );
}

export default async function AgencyPartnersSection({
  locale,
}: {
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "AgencyPartners" });
  const cards = t.raw("cards") as CardData[];

  return (
    <section id="agency-partners" className="bg-white">
      <SpacerLarge />
      <PaddingGlobal>
        <h2 className="font-display max-w-[50rem] text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
          {t.rich("heading", {
            highlight: (chunks) => <span className="text-green">{chunks}</span>,
          })}
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:mt-10 lg:grid-cols-4">
          {cards.map((card, index) => (
            <PartnerCard key={card.tag} {...card} index={index} />
          ))}
        </div>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

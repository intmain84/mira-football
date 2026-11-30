"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import PlusMinusIcon from "@/components/UI/icons/PlusMinusIcon";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

type FaqItemData = {
  question: string;
  answer: string;
};

function FaqRow({
  index,
  question,
  answer,
  isOpen,
  onToggle,
}: FaqItemData & { index: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <li className="border-b border-stroke">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex min-h-[4.625rem] w-full cursor-pointer items-center justify-between gap-4 text-left"
      >
        <span className="flex items-center gap-5 py-4 pl-6">
          <span className="w-[1.625rem] shrink-0 font-display text-xs leading-4 tracking-[0.1rem] text-black">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="s1 text-black">{question}</span>
        </span>

        <span
          className={`flex size-[2.875rem] shrink-0 items-center justify-center transition-colors duration-300 ${
            isOpen ? "bg-green" : "bg-gray-background group-hover:bg-green"
          }`}
        >
          <PlusMinusIcon open={isOpen} className="size-[1.125rem] text-black" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="s2 max-w-[60.875rem] pb-[1.625rem] pl-[4.375rem] text-black/70">
            {answer}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function FaqSection() {
  const t = useTranslations("Faq");
  const items = t.raw("items") as FaqItemData[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white">
      <SpacerLarge />
      <PaddingGlobal>
        <div className="mx-auto lg:max-w-[70.625rem]">
          <h2 className="font-display text-[clamp(3rem,2.6807rem+1.188vw,3.75rem)] font-bold uppercase leading-none text-black">
            {t("heading")}
          </h2>

          <ul className="mt-8 lg:mt-[3.125rem]">
            {items.map((item, index) => (
              <FaqRow
                key={item.question}
                index={index}
                {...item}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            ))}
          </ul>
        </div>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}

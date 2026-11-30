"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";
import ChevronIcon from "./icons/ChevronIcon";

const STORAGE_KEY = "NEXT_LOCALE";

const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  ru: "Русский",
};

function currentLocaleFrom(pathname: string): string {
  return pathname === "/ru" || pathname.startsWith("/ru/") ? "ru" : "en";
}

function hrefFor(locale: string, pathname: string): string {
  const isRu = currentLocaleFrom(pathname) === "ru";
  const rest = isRu ? pathname.slice(3) || "/" : pathname;

  if (locale === routing.defaultLocale) {
    return rest;
  }

  return rest === "/" ? `/${locale}` : `/${locale}${rest}`;
}

export default function LanguageDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const currentLocale = currentLocaleFrom(pathname);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className="s4-caps flex cursor-pointer items-center gap-[0.1875rem] text-black"
      >
        {currentLocale.toUpperCase()}
        <ChevronIcon
          className={`h-[0.375rem] w-[0.1875rem] transition-transform duration-300 ${
            isOpen ? "-rotate-90" : "rotate-90"
          }`}
        />
      </button>

      <div
        className={`absolute left-0 top-full z-50 mt-2 flex w-[5.5rem] flex-col border border-stroke bg-white transition-all duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        {routing.locales.map((locale) => (
          <a
            key={locale}
            href={hrefFor(locale, pathname)}
            onClick={() => {
              try {
                window.localStorage.setItem(STORAGE_KEY, locale);
              } catch {
                // localStorage может быть недоступен
              }
              setIsOpen(false);
            }}
            className={`s4-caps cursor-pointer px-3 lg:px-2 py-3 lg:py-1.5 text-black ${
              locale === currentLocale ? "bg-green" : ""
            }`}
          >
            {LANGUAGE_NAMES[locale]}
          </a>
        ))}
      </div>
    </div>
  );
}

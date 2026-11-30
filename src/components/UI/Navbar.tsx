"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { gsap } from "gsap";
import BurgerToggleIcon from "./icons/BurgerToggleIcon";
import Logo from "./icons/Logo";
import LanguageDropdown from "./LanguageDropdown";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import { useLenisControls } from "@/components/providers/SmoothScrollProvider";

const NAV_LINKS = [
  { key: "about", href: "#about" },
  { key: "format", href: "#format" },
  { key: "prize", href: "#dubai-trip" },
  { key: "mira", href: "#mira-projects" },
  { key: "faq", href: "#faq" },
] as const;
const HIDE_THRESHOLD = 60; // px scrolled before the navbar is allowed to hide
const DESKTOP_BREAKPOINT = 1024; // Tailwind's lg
const MOBILE_NAVBAR_HEIGHT = 48; // 3rem, matches the header's own h-12
const DESKTOP_NAVBAR_HEIGHT = 60; // 3.75rem, matches the header's own lg:h-[3.75rem]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const t = useTranslations("Navbar");
  const { open } = useTakePartModal();
  const { stop: stopLenis, start: startLenis } = useLenisControls();
  const pathname = usePathname();
  const homeHref =
    pathname === "/ru" || pathname.startsWith("/ru/") ? "/ru" : "/";

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const setItemRef = (index: number, node: HTMLAnchorElement | null) => {
    itemRefs.current[index] = node;
  };

  // Stops Lenis (which drives the real window scroll from its own
  // wheel/touch listeners) instead of toggling `overflow: hidden` on body —
  // that would also hide the scrollbar and shift the page width by its
  // size. This blocks scrolling while leaving the scrollbar exactly as it
  // was, same mechanism the Take Part modal uses.
  useEffect(() => {
    if (isOpen) {
      stopLenis();
    } else {
      startLenis();
    }
  }, [isOpen, stopLenis, startLenis]);

  // Accordion reveal: the nav panel's own `height` (never `transform`)
  // expands from 0 to the space below the header, clipped by
  // `overflow-hidden` so nothing shows past the still-growing edge. Links
  // animate separately (y + opacity, staggered) on top of that, so they
  // read as settling into an already-opening panel rather than dropping
  // in from above. One timeline drives both directions — closing just
  // `reverse()`s whatever `open` built, instead of hand-authoring a
  // mirrored close sequence.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const items = itemRefs.current.filter(
      (el): el is HTMLAnchorElement => el !== null,
    );

    if (isOpen) {
      const navbarHeight =
        window.innerWidth >= DESKTOP_BREAKPOINT
          ? DESKTOP_NAVBAR_HEIGHT
          : MOBILE_NAVBAR_HEIGHT;
      const targetHeight = window.innerHeight - navbarHeight;

      const tl = gsap.timeline();
      tl.to(nav, { height: targetHeight, duration: 0.5, ease: "power3.inOut" }).fromTo(
        items,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: "power3.out" },
        "-=0.25",
      );
      timelineRef.current = tl;
    } else {
      timelineRef.current?.reverse();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= HIDE_THRESHOLD) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isVisible = !hidden || isOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
          isVisible ? "bg-white" : "bg-transparent"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-12 z-50 h-px transition-colors duration-300 lg:top-[3.75rem] ${
            isOpen ? "bg-stroke" : "bg-transparent"
          }`}
        />

        <PaddingGlobal>
          <div className="flex h-12 items-center justify-between lg:h-[3.75rem]">
            <button
              type="button"
              aria-label={isOpen ? t("close") : t("open")}
              onClick={() => setIsOpen((value) => !value)}
              className={`relative z-10 flex cursor-pointer items-center justify-center text-black transition-opacity duration-300 ${
                isVisible ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <BurgerToggleIcon open={isOpen} className="size-[1.75rem]" />
            </button>

            <div
              className={`flex items-center gap-6 transition-opacity duration-300 ${
                isVisible ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <LanguageDropdown />
              <button
                type="button"
                onClick={open}
                className="s4-caps cursor-pointer text-black"
              >
                {t("takePart")}
              </button>
            </div>
          </div>
        </PaddingGlobal>

        {/* `nav` is only the accordion mask (height 0 -> target,
            overflow-hidden) — it must not also be what centers the links,
            or their center point would travel down as the height grows.
            The inner div is permanently sized to the panel's fully-open
            height, so the links sit at their final position from the
            start; growing the mask just reveals progressively more of
            that fixed layout from the top down. */}
        <nav
          ref={navRef}
          className="fixed inset-x-0 top-12 z-40 h-0 overflow-hidden bg-white lg:top-[3.75rem]"
        >
          <div className="flex h-[calc(100dvh-3rem)] flex-col items-center justify-center gap-8 sm:flex-row sm:gap-[3.9375rem] lg:h-[calc(100dvh-3.75rem)]">
            {NAV_LINKS.map(({ key, href }, index) => (
              <a
                key={key}
                ref={(node) => setItemRef(index, node)}
                href={href}
                onClick={() => setIsOpen(false)}
                className="h3 cursor-pointer text-black transition-colors hover:text-green"
              >
                {t(key)}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <a
        href={homeHref}
        className="fixed top-2 left-1/2 z-[60] flex h-[1.9375rem] w-[1.8125rem] -translate-x-1/2 items-center justify-center mix-blend-difference cursor-pointer text-white lg:h-[2.625rem] lg:w-[2.5rem]"
      >
        <Logo className="size-full" />
      </a>
    </>
  );
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MOBILE_NAVBAR_HEIGHT = 48; // 3rem, matches Navbar.tsx
const DESKTOP_NAVBAR_HEIGHT = 60; // 3.75rem, matches Navbar.tsx
const DESKTOP_BREAKPOINT = 1024; // Tailwind's lg

type LenisControls = {
  stop: () => void;
  start: () => void;
};

const LenisControlsContext = createContext<LenisControls | null>(null);

// Lenis captures wheel/touch input itself and drives the real scroll
// position from its own RAF loop, so `document.body.style.overflow =
// "hidden"` alone doesn't stop it — that only hides the scrollbar. Anything
// that needs to fully lock page scroll (e.g. a modal) must also call
// `stop()`/`start()` here.
export function useLenisControls(): LenisControls {
  const context = useContext(LenisControlsContext);
  if (!context) {
    throw new Error("useLenisControls must be used within a SmoothScrollProvider");
  }
  return context;
}

// Site-wide inertial scroll. Lenis smooths the real window.scrollY via RAF
// instead of moving content with a CSS transform in a virtualized container,
// so existing position:sticky (HeroSection's video pin, WinnerSection's
// column) and window.scrollY reads (Navbar's hide-on-scroll) keep working
// unmodified. Driven off gsap.ticker — the officially recommended Lenis+GSAP
// wiring — so AboutSection's ScrollTrigger reveal stays in sync.
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      const navbarHeight =
        window.innerWidth >= DESKTOP_BREAKPOINT ? DESKTOP_NAVBAR_HEIGHT : MOBILE_NAVBAR_HEIGHT;
      lenis.scrollTo(target as HTMLElement, { offset: -navbarHeight });
    };
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);
  const controls = useMemo<LenisControls>(() => ({ stop, start }), [stop, start]);

  return (
    <LenisControlsContext.Provider value={controls}>{children}</LenisControlsContext.Provider>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "gsap";
import HeroVideo from "./HeroVideo";
import HeroOverlay from "./HeroOverlay";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";

// HeroVideo sits alone in the sticky box and is pinned via plain CSS
// `position: sticky`, not GSAP's `pin` (tried first — ScrollTrigger's
// `pin` locks the pinned element's width/height inline to whatever it
// measured at setup, fighting any layout that isn't static). `sticky`
// has none of that: the browser recomputes the box natively every
// frame, so `stickyRef` is always exactly `100lvh`, no drift.
//
// `stickyRef` spans the FULL viewport (`top-0 h-[100lvh]`), reaching behind
// the fixed `Navbar` instead of stopping at its height. `<main>` has
// `pt-12`/`lg:pt-15` (matches Navbar's own height) so every OTHER section
// starts below the bar — `sectionRef` cancels that just for Hero via a
// matching negative margin, pulling it up to the true top of the page.
// This isn't cosmetic: an earlier version stopped the sticky box at the
// navbar's height, and once the overlay slid a word row above that box's
// own top edge, there was no video left there to blend against —
// mix-blend-mode has nothing to composite with past that edge, so it
// rendered the sheet unblended (solid black-on-white) in a band that
// happened to line up with the navbar. Reaching the sticky box behind the
// navbar removes that edge entirely.
//
// HeroOverlay is a second, ordinary (non-sticky, non-absolute) sibling
// right after the sticky video box, pulled up to overlap it at scroll
// position 0 via `-mt-[100lvh]`. Being a normal flow element, it scrolls
// away with the page at the native 1:1 rate while the sticky video stays
// pinned underneath — the same "text slides off, video stays and holds"
// effect a GSAP `top: 0 -> -100%` scrub tween used to produce, but with
// zero JS ever touching its position.
//
// That's not a simplification for its own sake: Safari has (at least)
// two distinct bugs where mix-blend-mode against a live <video> breaks.
// One: anything writing an inline style to an ANCESTOR of the blended
// sheet during scroll broke it — confirmed by bisecting a standalone
// reproduction (ScrollTrigger's old scrub tween writing `top` to
// HeroOverlay, an ancestor of the sheet, broke it within ~1s of real
// playback starting, even before any scroll happened). The negative-
// margin/sticky pair here sidesteps that one entirely — nothing ever
// writes to HeroOverlay's position. Two: separately, the GSAP entrance
// tween on the word spans themselves (descendants of the sheet, not
// ancestors) used to work WHILE it was running and then break the
// instant it finished — fixed by `will-change: transform, opacity` on
// those spans, see HeroOverlay's comment for why.
//
// HeroOverlay still carries its own `pt-12`/`lg:pt-15`: its wrapper here
// is sized to exactly `100svh` (see the unit discussion below for why
// it's `svh` and not `lvh` to match the sticky box), so without that
// padding MIRA would start cropped under the navbar on the very first
// frame.
//
// Neither `dvh` nor a single consistent unit works for both boxes here.
// `dvh` recomputes live as a mobile browser's chrome (address bar)
// hides/shows during scroll, and since these heights have to match each
// other exactly (sticky box vs. the margin that cancels it), any
// mid-scroll change caused a visible jump. `svh`/`lvh` don't recompute
// mid-scroll, but they're the two fixed extremes (chrome shown/hidden)
// and pick opposite tradeoffs:
// - The STICKY VIDEO uses `lvh`: `svh` there was smaller than the real
//   viewport once the chrome hides, leaving a gap of blank page below
//   the video until the next section scrolled up far enough to cover
//   it. `lvh` is never smaller than the actual viewport, so the video
//   always fully covers the screen — the only cost is that while the
//   chrome is showing, the box (and the video filling it, via
//   `object-fit: cover`) is slightly taller than what's visible, so a
//   sliver of it sits pinned just out of view below the fold. Harmless
//   for a video, since there's nothing there to interact with.
// - HeroOverlay's own wrapper uses `svh` instead, specifically because
//   `lvh` there was NOT harmless: unlike the video, this box's last
//   child is the real, clickable CTA Button, and sizing it to `lvh`
//   pushed that button below the fold — off-screen and unreachable —
//   for as long as the chrome was showing. `svh` guarantees the
//   overlay's own content, button included, always fits inside
//   whatever's actually visible. Its `-mt-[100lvh]` margin stays tied
//   to the sticky box's height regardless (that's cancelling flow space
//   the sticky box reserves, not sizing the overlay itself), so the two
//   boxes' tops still line up correctly even though their heights now
//   use different units.
export default function Hero() {
  const t = useTranslations("Hero");
  const { open } = useTakePartModal();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const wordRowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pillsRef = useRef<HTMLDivElement>(null);

  const words: [string, string, string, string] = [
    t("word1"),
    t("word2"),
    t("word3"),
    t("word4"),
  ];
  const pillItems = [t("eventDate"), t("eventVenue"), t("eventCity")];

  const setWordRowRef = (index: number, node: HTMLSpanElement | null) => {
    wordRowRefs.current[index] = node;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance on load: MIRA, then FOOTBALL, then TOURNAMENT, each in
      // turn, then UZBEKISTAN and the pills together as the last beat. All
      // targets are descendants of (not ancestors of) the mix-blend-mode
      // sheet, so animating their own transform/opacity doesn't touch the
      // sheet's own backdrop chain — safe.
      const [mira, football, tournament, uzbekistan] = wordRowRefs.current;
      gsap
        .timeline()
        .fromTo(
          mira,
          { y: 40, opacity: 0 },
          { y: 13, opacity: 1, duration: 0.6, ease: "power3.out" },
        )
        .fromTo(
          football,
          { y: 40, opacity: 0 },
          { y: 13, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.40",
        )
        .fromTo(
          tournament,
          { y: 40, opacity: 0 },
          { y: 13, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.40",
        )
        .fromTo(
          uzbekistan,
          { y: 40, opacity: 0 },
          { y: 13, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.40",
        )
        // Animates pillsRef's own *children* (the pill text spans), not
        // pillsRef.current itself: that container's `bg-white` needs to
        // stay fully opaque throughout — fading the container would fade
        // its background too, showing the video through it until the
        // tween finishes. It's also the same reason this one is
        // opacity-only, no `y`: a leftover translateY on the *container*
        // (unlike an inner span) shifts it visually without moving the
        // flex space it reserves — Button, right after it in the flex
        // column, still starts exactly where the untransformed layout
        // says pillsRef ends, so any surviving `y` here would make the
        // (now visually offset) pills box spill into Button's territory.
        .fromTo(
          pillsRef.current?.children ?? [],
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: "power3.out" },
          "<",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative -mt-12 h-[200lvh] lg:-mt-15"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100lvh]">
        <HeroVideo />
      </div>

      <div className="-mt-[100lvh] h-[100svh]">
        <HeroOverlay
          words={words}
          pillItems={pillItems}
          cta={t("cta")}
          onCtaClick={open}
          setWordRowRef={setWordRowRef}
          pillsRef={pillsRef}
        />
      </div>
    </section>
  );
}

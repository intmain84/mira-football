import Button from "@/components/UI/Button";

type HeroOverlayProps = {
  words: [string, string, string, string];
  pillItems: string[];
  cta: string;
  onCtaClick: () => void;
  setWordRowRef: (index: number, node: HTMLSpanElement | null) => void;
  pillsRef?: React.Ref<HTMLDivElement>;
};

// The only element that needs to "reveal" the video is this white sheet
// with black text, composited against whatever is directly behind it
// (HeroVideo) — no SVG mask, no per-word measuring, just CSS compositing
// math on real DOM text. Uses `lighten` rather than `screen`: for pure
// black text on a pure white sheet the two blend equations are
// mathematically identical (lighten(0,x) = max(0,x) = x = screen(0,x);
// lighten(255,x) = 255 = screen(255,x)), so this is a visual no-op.
//
// Both animated word spans and the pill spans carry `will-change:
// transform, opacity` (Tailwind's `will-change-[transform,opacity]`).
// This is the actual fix for a Safari bug where mix-blend-mode against
// a live <video> works fine while the GSAP entrance tween is running,
// then breaks (solid black-on-white) the moment it finishes — confirmed
// by isolating the GSAP timeline as the only variable across many
// dead-end attempts (screen vs lighten, canvas instead of <video>, a
// permanent keep-alive nudge animation, background-clip: text). Safari
// appears to demote the animated element off its own compositor layer
// once nothing is actively writing to it every frame, which desyncs the
// blend from the video; `will-change` keeps that layer promoted
// permanently instead of only for the animation's duration, so the sync
// never breaks in the first place.
// Bebas Neue's capitals sit ~0.08em above the middle of a 1em line box
// (ascent 750 / descent -250, cap height 700), so a centered word looks pushed
// up. `relative top-[..em]` on the word nudges it down without changing the
// row's size (padding would grow every row and push the CTA off-screen).
// First value is below lg (mobile / tablet), the lg: one is desktop. The lg
// value is tied to the pills' bottom offset below, so change them together.
const WORD_NUDGE = "relative top-[0em] lg:top-[0.04em]";

export default function HeroOverlay({
  words,
  pillItems,
  cta,
  onCtaClick,
  setWordRowRef,
  pillsRef,
}: HeroOverlayProps) {
  return (
    <div className="relative flex h-full flex-col pt-12 lg:pt-15">
      {/* Positioning context for the pills at lg+. A plain wrapper with no
          inline styles / transforms, and not an ancestor of anything animated,
          so it can't disturb the sheet's blend (see the note above). */}
      <div className="relative flex shrink-0 grow flex-col">
        <div className="relative grow shrink-0 bg-white mix-blend-lighten">
          <h1
            className={`flex size-full flex-col divide-y divide-stroke border-t border-stroke`}
          >
            {words.slice(0, 3).map((word, index) => (
              <span
                key={word}
                className={`flex flex-1 items-center px-4 font-display text-[clamp(5rem,10vw,12rem)] leading-none font-bold text-black uppercase lg:px-8`}
              >
                <span
                  ref={(node) => setWordRowRef(index, node)}
                  className={`${WORD_NUDGE} opacity-0 will-change-[transform,opacity]`}
                >
                  {word}
                </span>
              </span>
            ))}
            <span className="flex flex-1 items-center justify-end px-4 font-display text-[clamp(5rem,10vw,12rem)] leading-none font-bold text-black uppercase lg:px-8">
              <span
                ref={(node) => setWordRowRef(3, node)}
                className={`${WORD_NUDGE} opacity-0 will-change-[transform,opacity]`}
              >
                {words[3]}
              </span>
            </span>
          </h1>
        </div>

        {/* Below lg: full-width rows with divider lines, matching the words
          sheet above. At lg it switches to the floating pill row, absolute
          inside the wrapper above (so relative to the words sheet, not the
          screen) with its bottom edge on the bottom of the last word's
          letters. The bottom value is derived from the word rows:
          12.5% = half of a row (a quarter of the sheet's height),
          0.35em = 0.25em of descent below the baseline + WORD_NUDGE + a small extra, in the
          word's own font size. Change WORD_NUDGE and this together. */}
        <div
          ref={pillsRef}
          className="flex shrink-0 flex-col divide-y divide-stroke border-y border-stroke bg-white lg:absolute lg:bottom-[calc(12.5%_-_0.35*clamp(5rem,10vw,12rem))] lg:flex-row lg:flex-wrap lg:items-center lg:divide-y-0 lg:border-0 lg:bg-transparent lg:px-8 lg:py-0"
        >
          {pillItems.map((item) => (
            <span
              key={item}
              className="s4-caps w-full px-4 py-3 text-center text-dark-blue opacity-0 will-change-[transform,opacity] lg:w-auto lg:rounded-full lg:border lg:border-stroke lg:bg-white lg:px-4 lg:py-2 lg:text-black"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <Button onClick={onCtaClick} className="relative z-2 w-full shrink-0">
        {cta}
      </Button>
    </div>
  );
}

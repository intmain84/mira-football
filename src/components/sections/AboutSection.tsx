"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { paddings } from "@/components/common/PaddingGlobal";
import Button from "@/components/UI/Button";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Pitch markings: a corner arc and a goal-box ("gate") outline.
function FieldCorner({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 59 59"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M58.77 57.9619C43.4286 57.7745 28.7637 51.6184 17.8853 40.7992C7.00702 29.9801 0.771026 15.3489 0.499933 0.00880237"
        stroke="#C1C1C1"
      />
    </svg>
  );
}

function FieldGate({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 207 338"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30.3558 237.058C20.9401 228.392 13.425 217.866 8.28602 206.146C3.14699 194.425 0.495771 181.767 0.500005 168.969C0.50424 156.172 3.16384 143.515 8.31062 131.798C13.4574 120.082 20.9794 109.561 30.4009 100.9"
        stroke="#C1C1C1"
      />
      <rect x="30.5" y="0.5" width="176" height="337" stroke="#C1C1C1" />
      <rect x="136.5" y="101.5" width="70" height="135" stroke="#C1C1C1" />
    </svg>
  );
}

export default function AboutSection() {
  const t = useTranslations("About");
  const { open } = useTakePartModal();

  const sectionRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const ballImageRef = useRef<HTMLImageElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        fieldRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
      )
        .fromTo(
          ballRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
        )
        .fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
        )
        .fromTo(
          textRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
        );

      gsap.to(ballImageRef.current, {
        rotation: 360,
        duration: 6,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative lg:min-h-[calc(100dvh-3.75rem)] py-16 md:py-60 bg-gray-background ${paddings.mobile} ${paddings.md} ${paddings.lg}`}
    >
      <div
        id="futbol-field"
        ref={fieldRef}
        className="flex flex-col gap-60 relative w-full overflow-hidden lg:w-auto py-38 px-6 lg:p-0 lg:absolute lg:top-30 lg:left-8 lg:bottom-30 lg:right-8 border border-stroke opacity-0"
      >
        <div className="absolute left-0 right-0 border-t border-stroke top-1/2 lg:hidden"></div>
        <div className="absolute border-r border-stroke lg:w-auto lg:top-0 lg:left-1/2 lg:h-full hidden lg:block"></div>
        <FieldCorner className="absolute -top-3 right-0 w-11 lg:w-15" />
        <FieldCorner className="absolute -top-3 left-0 -rotate-90 w-11 lg:w-15" />
        <FieldCorner className="absolute bottom-0 right-0 rotate-90 w-11 lg:w-15" />
        <FieldCorner className="absolute bottom-0 left-0 transform rotate-180 w-11 lg:w-15" />

        {/* Top mobile and desktop gates */}
        <FieldGate className="absolute w-30 lg:w-50 -top-10 left-1/2 transform -translate-x-1/2 -rotate-90 lg:translate-0 lg:rotate-0 lg:top-1/2 lg:left-auto lg:-right-px lg:-translate-y-1/2" />

        {/* Bottom mobile gates */}
        <FieldGate className="absolute left-1/2 transform w-30 -translate-x-1/2 -bottom-10 rotate-90 lg:hidden" />

        <h2
          ref={headingRef}
          className="h5 text-center lg:text-left lg:absolute lg:left-0 z-11 lg:top-1/2 lg:-translate-y-1/2  lg:max-w-103 lg:ml-15 lg:text-[3.375rem] opacity-0"
        >
          {t("heading")}
        </h2>

        <div
          ref={textRef}
          className="flex flex-col items-center lg:items-start gap-6 z-11 text-center lg:text-left lg:absolute lg:top-1/2 lg:left-[67%] lg:-translate-y-1/2 lg:max-w-52 opacity-0"
        >
          <p>{t("description")}</p>
          <Button onClick={open}>{t("cta")}</Button>
        </div>

        <div
          ref={ballRef}
          className="absolute h-45 w-45 z-10 lg:h-70 lg:w-70 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0"
        >
          <div className="absolute inset-0 rounded-full bg-gray-background border border-stroke"></div>
          <Image
            ref={ballImageRef}
            src="/images/field/tournament-ball.avif"
            alt="Football"
            width={700}
            height={700}
            className="absolute"
          />
        </div>
      </div>
    </section>
  );
}

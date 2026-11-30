"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import { useLenisControls } from "@/components/providers/SmoothScrollProvider";
import { isStepValid, type Step } from "@/lib/takePartValidation";
import CloseIcon from "@/components/UI/icons/CloseIcon";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3TeamDetails from "./steps/Step3TeamDetails";
import Step3ContactDetails from "./steps/Step3ContactDetails";
import SuccessScreen from "./SuccessScreen";
import ErrorScreen from "./ErrorScreen";

const STEPS: Step[] = [1, 2, 3];

export default function TakePartModal() {
  const t = useTranslations("TakePartForm");
  const { isOpen, currentStep, furthestStepVisited, form, status, close, goToStep, goNext } =
    useTakePartModal();

  const { stop: stopLenis, start: startLenis } = useLenisControls();
  const cardRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      stopLenis();
    } else {
      startLenis();
    }
  }, [isOpen, stopLenis, startLenis]);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement;
      cardRef.current?.focus();
    } else if (triggerRef.current instanceof HTMLElement) {
      triggerRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab" || !cardRef.current) return;

      const focusable = cardRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  const isFormDone = status === "success" || status === "error";
  const nextLabel = currentStep === 3 ? t("sendButton") : t("nextButton");
  const canAdvance = isStepValid(currentStep, form) && status !== "submitting";

  const renderStep = () => {
    if (currentStep === 1) return <Step1 />;
    if (currentStep === 2) return <Step2 />;
    return form.applicationType === "individual" ? <Step3ContactDetails /> : <Step3TeamDetails />;
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:p-4 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* `data-lenis-prevent`: while the modal is open, Lenis is stopped
          (see the effect above), and a stopped Lenis calls
          `preventDefault()` on every wheel/touch event it sees UNLESS the
          target carries this attribute — without it, touch scrolling
          inside this card (needed when content is taller than the
          viewport) is blocked everywhere Lenis's own listener sees it. */}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        data-lenis-prevent
        className={`relative flex h-full w-full flex-col overflow-y-auto bg-dark-blue p-4 outline-none lg:h-auto lg:overflow-visible lg:p-6 ${
          isFormDone ? "lg:w-[26.25rem] lg:min-h-[25.875rem]" : "lg:w-[37.5rem]"
        }`}
      >
        <div className="flex h-9 w-full shrink-0 items-center justify-between">
          {!isFormDone ? (
            <span className="s3 bg-white/10 px-4 py-2 text-white">{t("stepBadge")}</span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="flex size-[2.125rem] shrink-0 cursor-pointer items-center justify-center bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
          >
            <CloseIcon className="size-[1.125rem]" />
          </button>
        </div>

        {isFormDone ? (
          <div className="flex flex-1 flex-col items-center justify-center">
            {status === "success" && <SuccessScreen />}
            {status === "error" && <ErrorScreen />}
          </div>
        ) : (
          <div className="mt-8 flex-1 lg:mt-[3.75rem] lg:flex-initial">{renderStep()}</div>
        )}

        {!isFormDone && (
          <div className="mt-4 flex w-full shrink-0 items-center gap-6 lg:mt-12 lg:gap-4">
            <div className="flex shrink-0 gap-2">
              {STEPS.map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => goToStep(step)}
                  disabled={step > furthestStepVisited}
                  className={`flex size-8 items-center justify-center border text-base text-white backdrop-blur-[10px] transition-opacity duration-200 ${
                    step === currentStep ? "border-white" : "border-white/50 opacity-50"
                  } ${step > furthestStepVisited ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  {step}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={!canAdvance}
              className={`s3-caps flex h-[3.125rem] flex-1 items-center justify-center px-8 uppercase transition-colors duration-300 ${
                canAdvance
                  ? "cursor-pointer bg-green text-black hover:bg-green-light"
                  : "cursor-not-allowed bg-white/20 text-white/50"
              }`}
            >
              {nextLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

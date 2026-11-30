"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import {
  isStepValid,
  type Step,
  type TakePartFormState,
  type TakePartPayload,
} from "@/lib/takePartValidation";
import { DEFAULT_COUNTRY_DIAL_OPTION } from "@/lib/countryCodes";
import { TAKE_PART_WEBHOOK_URL } from "@/lib/config";
import { captureQuery, getQuery } from "@/lib/queryParams";
import TakePartModal from "@/components/UI/TakePartModal/TakePartModal";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

const initialForm: TakePartFormState = {
  fullName: "",
  agency: "",
  role: "",
  applicationType: null,
  teamName: "",
  teamSize: "",
  whatsappDialCode: DEFAULT_COUNTRY_DIAL_OPTION.dialCode,
  whatsappNumber: "",
  email: "",
};

type TakePartModalContextValue = {
  isOpen: boolean;
  currentStep: Step;
  furthestStepVisited: Step;
  form: TakePartFormState;
  status: SubmitStatus;
  open: () => void;
  close: () => void;
  goToStep: (step: Step) => void;
  updateForm: (patch: Partial<TakePartFormState>) => void;
  goNext: () => void;
  retry: () => void;
};

const TakePartModalContext = createContext<TakePartModalContextValue | null>(
  null,
);

function buildPayload(form: TakePartFormState, lang: Locale): TakePartPayload {
  const isIndividual = form.applicationType === "individual";

  return {
    fullName: form.fullName,
    agency: form.agency,
    role: (form.role || "other") as TakePartPayload["role"],
    applicationType: (form.applicationType ??
      "individual") as TakePartPayload["applicationType"],
    ...(isIndividual
      ? {}
      : { teamName: form.teamName, teamSize: form.teamSize }),
    whatsapp: `${form.whatsappDialCode}${form.whatsappNumber}`,
    email: form.email,
    lang,
    // Raw query string (utm_*, fbclid, ...), passed through as is.
    query: getQuery(),
  };
}

export default function TakePartModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useLocale() as Locale;
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [furthestStepVisited, setFurthestStepVisited] = useState<Step>(1);
  const [form, setForm] = useState<TakePartFormState>(initialForm);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  useEffect(captureQuery, []);

  // Reset on open, not on close: the modal stays mounted and fades out over
  // 300ms, so resetting on close would swap its content out from under the
  // still-visible fade (e.g. a flash of step 1). Resetting here instead
  // means the close animation just fades out whatever was last showing,
  // undisturbed, and the form is already clean by the time it's opened again.
  const open = () => {
    setCurrentStep(1);
    setFurthestStepVisited(1);
    setForm(initialForm);
    setStatus("idle");
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const goToStep = (step: Step) => {
    if (step <= furthestStepVisited) {
      setCurrentStep(step);
    }
  };

  const updateForm = (patch: Partial<TakePartFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const submit = async () => {
    const payload = buildPayload(form, locale);

    setStatus("submitting");
    try {
      const response = await fetch(TAKE_PART_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const goNext = () => {
    if (!isStepValid(currentStep, form)) return;

    if (currentStep < 3) {
      const next = (currentStep + 1) as Step;
      setCurrentStep(next);
      setFurthestStepVisited((prev) => (next > prev ? next : prev));
      return;
    }

    void submit();
  };

  const retry = () => {
    setStatus("idle");
  };

  return (
    <TakePartModalContext.Provider
      value={{
        isOpen,
        currentStep,
        furthestStepVisited,
        form,
        status,
        open,
        close,
        goToStep,
        updateForm,
        goNext,
        retry,
      }}
    >
      {children}
      <TakePartModal />
    </TakePartModalContext.Provider>
  );
}

export function useTakePartModal(): TakePartModalContextValue {
  const context = useContext(TakePartModalContext);
  if (!context) {
    throw new Error(
      "useTakePartModal must be used within a TakePartModalProvider",
    );
  }
  return context;
}

import type { Locale } from "@/i18n/routing";

export type Step = 1 | 2 | 3;

export type ApplicationType = "team" | "team-recruiting" | "individual";

export type Role = "" | "agent" | "broker" | "manager" | "other";

export type TakePartFormState = {
  fullName: string;
  agency: string;
  role: Role;
  applicationType: ApplicationType | null;
  teamName: string;
  teamSize: string;
  whatsappDialCode: string;
  whatsappNumber: string;
  email: string;
};

export type TakePartPayload = {
  fullName: string;
  agency: string;
  role: Exclude<Role, "">;
  applicationType: ApplicationType;
  teamName?: string;
  teamSize?: string;
  whatsapp: string;
  email: string;
  lang: Locale;
  query: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

const isNonEmpty = (value: string) => value.trim().length > 0;

const isTeamChoice = (choice: ApplicationType | null) =>
  choice === "team" || choice === "team-recruiting";

export function isStepValid(step: Step, form: TakePartFormState): boolean {
  if (step === 1) {
    return (
      isNonEmpty(form.fullName) && isNonEmpty(form.agency) && form.role !== ""
    );
  }

  if (step === 2) {
    return form.applicationType !== null;
  }

  // step 3
  const hasContactFields =
    isNonEmpty(form.whatsappDialCode) &&
    isNonEmpty(form.whatsappNumber) &&
    isValidEmail(form.email);

  if (isTeamChoice(form.applicationType)) {
    return (
      hasContactFields && isNonEmpty(form.teamName) && isNonEmpty(form.teamSize)
    );
  }

  return hasContactFields;
}

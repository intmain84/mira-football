"use client";

import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import type { ApplicationType } from "@/lib/takePartValidation";
import RadioCardGroup from "../fields/RadioCardGroup";

type Step2Option = { value: string; title: string; subtitle: string };

export default function Step2() {
  const t = useTranslations("TakePartForm.step2");
  const { form, updateForm } = useTakePartModal();
  const options = t.raw("options") as Step2Option[];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-4 text-white">
        <p className="h4">{t("heading")}</p>
        <p className="text-base">{t("description")}</p>
      </div>

      <RadioCardGroup
        name="applicationType"
        options={options}
        value={form.applicationType}
        onChange={(value) => updateForm({ applicationType: value as ApplicationType })}
      />
    </div>
  );
}

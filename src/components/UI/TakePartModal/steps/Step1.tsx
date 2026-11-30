"use client";

import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import type { Role } from "@/lib/takePartValidation";
import FloatingLabelInput from "../fields/FloatingLabelInput";
import PillSelectGroup from "../fields/PillSelectGroup";

type RoleOption = { value: string; label: string };

export default function Step1() {
  const t = useTranslations("TakePartForm.step1");
  const { form, updateForm } = useTakePartModal();
  const roleOptions = t.raw("roleOptions") as RoleOption[];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-4 text-white">
        <p className="h4">{t("heading")}</p>
        <p className="text-base">{t("subheading")}</p>
      </div>

      <div className="flex w-full flex-col gap-4">
        <FloatingLabelInput
          name="fullName"
          label={t("fullNameLabel")}
          value={form.fullName}
          onChange={(value) => updateForm({ fullName: value })}
        />
        <FloatingLabelInput
          name="agency"
          label={t("agencyLabel")}
          value={form.agency}
          onChange={(value) => updateForm({ agency: value })}
        />
        <div className="flex flex-col gap-3 border border-white/20 bg-white/10 p-4 lg:gap-4">
          <span className="text-base text-white">{t("roleLabel")}</span>
          <PillSelectGroup
            name="role"
            options={roleOptions}
            value={form.role}
            onChange={(value) => updateForm({ role: value as Role })}
          />
        </div>
      </div>
    </div>
  );
}

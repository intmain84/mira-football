"use client";

import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import FloatingLabelInput from "../fields/FloatingLabelInput";
import PillSelectGroup from "../fields/PillSelectGroup";
import PhoneInput from "../fields/PhoneInput";

export default function Step3TeamDetails() {
  const t = useTranslations("TakePartForm.step3Team");
  const tCommon = useTranslations("TakePartForm");
  const { form, updateForm } = useTakePartModal();
  const teamSizeOptions = (t.raw("teamSizeOptions") as string[]).map((size) => ({
    value: size,
    label: size,
  }));

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-4 text-white">
        <p className="h4">{t("heading")}</p>
        <p className="text-base">{t("description")}</p>
      </div>

      <div className="flex w-full flex-col gap-4">
        <FloatingLabelInput
          name="teamName"
          label={t("teamNameLabel")}
          value={form.teamName}
          onChange={(value) => updateForm({ teamName: value })}
        />
        <div className="flex flex-col gap-3 border border-white/20 bg-white/10 p-4 lg:gap-4">
          <span className="text-base text-white">{t("teamSizeLabel")}</span>
          <PillSelectGroup
            name="teamSize"
            options={teamSizeOptions}
            value={form.teamSize}
            onChange={(value) => updateForm({ teamSize: value })}
          />
        </div>
        <PhoneInput
          label={t("whatsappLabel")}
          dialCode={form.whatsappDialCode}
          onDialCodeChange={(code) => updateForm({ whatsappDialCode: code })}
          number={form.whatsappNumber}
          onNumberChange={(digits) => updateForm({ whatsappNumber: digits })}
          searchPlaceholder={tCommon("phoneSearchPlaceholder")}
        />
        <FloatingLabelInput
          name="email"
          type="email"
          label={t("emailLabel")}
          value={form.email}
          onChange={(value) => updateForm({ email: value })}
        />
      </div>
    </div>
  );
}

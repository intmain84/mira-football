"use client";

import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import FloatingLabelInput from "../fields/FloatingLabelInput";
import PhoneInput from "../fields/PhoneInput";

export default function Step3ContactDetails() {
  const t = useTranslations("TakePartForm.step3Contact");
  const tCommon = useTranslations("TakePartForm");
  const { form, updateForm } = useTakePartModal();

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex flex-col gap-4 text-white">
        <p className="h4">{t("heading")}</p>
        <p className="text-base">{t("description")}</p>
      </div>

      <div className="flex w-full flex-col gap-4">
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

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import Button from "@/components/UI/Button";

export default function ErrorScreen() {
  const t = useTranslations("TakePartForm.error");
  const { retry } = useTakePartModal();

  return (
    <div className="flex w-full flex-col items-center gap-10 text-center text-white">
      <div className="relative size-[5.625rem] shrink-0">
        <Image src="/images/take-part-error-ball.avif" alt="" fill className="object-contain" />
      </div>
      <div className="flex flex-col gap-4">
        <p className="h5">{t("heading")}</p>
        <p className="text-base">{t("body")}</p>
      </div>
      <Button onClick={retry} className="w-full">
        {t("retry")}
      </Button>
    </div>
  );
}

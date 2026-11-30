import Image from "next/image";
import { useTranslations } from "next-intl";
import CheckmarkIcon from "@/components/UI/icons/CheckmarkIcon";

export default function SuccessScreen() {
  const t = useTranslations("TakePartForm.success");

  return (
    <div className="flex flex-col items-center gap-4 text-center text-white">
      <div className="relative size-[5.625rem] shrink-0">
        <Image src="/images/take-part-success-ball.avif" alt="" fill className="object-contain" />
        <CheckmarkIcon className="absolute top-[35px] left-[35.6px] h-[13.75px] w-[18.75px] text-white" />
      </div>
      <p className="h5 whitespace-pre-line">{t("heading")}</p>
      <p className="text-base whitespace-pre-line">{t("body")}</p>
    </div>
  );
}

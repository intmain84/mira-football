"use client";

import { useTakePartModal } from "@/components/providers/TakePartModalProvider";
import Button from "@/components/UI/Button";

export default function TakePartCta({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open } = useTakePartModal();

  return (
    <Button onClick={open} className={className}>
      {children}
    </Button>
  );
}

"use client";

import { useState } from "react";

type FloatingLabelInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  name: string;
  type?: "text" | "email";
  className?: string;
};

export default function FloatingLabelInput({
  label,
  value,
  onChange,
  name,
  type = "text",
  className,
}: FloatingLabelInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = isFocused || value.length > 0;

  return (
    <div
      className={`relative flex h-14 w-full items-end border border-white/20 bg-white/10 px-4 pb-2 ${className ?? ""}`}
    >
      <span
        className={`pointer-events-none absolute left-4 text-white transition-all duration-300 ease-out ${
          isFloating
            ? "top-2 translate-y-0 text-[12px] text-white/60"
            : "top-1/2 -translate-y-1/2 text-base"
        }`}
      >
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full bg-transparent text-base text-white outline-none"
      />
    </div>
  );
}

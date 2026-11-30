"use client";

import { useEffect, useRef, useState } from "react";
import ChevronIcon from "@/components/UI/icons/ChevronIcon";
import { COUNTRY_DIAL_OPTIONS } from "@/lib/countryCodes";

type CountryCodeDropdownProps = {
  dialCode: string;
  onChange: (dialCode: string) => void;
  searchPlaceholder: string;
};

function CountryCodeDropdown({
  dialCode,
  onChange,
  searchPlaceholder,
}: CountryCodeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const filteredOptions = COUNTRY_DIAL_OPTIONS.filter((option) =>
    option.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex cursor-pointer items-center gap-0.5 text-base text-white uppercase"
      >
        {dialCode}
        <ChevronIcon
          className={`h-1.5 w-[0.375rem] text-white transition-transform duration-300 ${
            isOpen ? "-rotate-90" : "rotate-90"
          }`}
        />
      </button>

      <div
        inert={!isOpen}
        className={`absolute left-0 top-full z-10 mt-2 flex max-h-60 w-64 flex-col overflow-hidden border border-white/20 bg-dark-blue transition-all duration-200 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          className="border-b border-white/20 bg-transparent px-3 py-2 text-sm text-white placeholder-white/50 outline-none"
        />
        <div className="overflow-y-auto">
          {filteredOptions.map((option) => (
            <button
              key={option.code}
              type="button"
              onClick={() => {
                onChange(option.dialCode);
                setIsOpen(false);
                setQuery("");
              }}
              className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-white transition-colors duration-200 hover:bg-white/10"
            >
              <span>{option.name}</span>
              <span className="text-white/60">{option.dialCode}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

type PhoneInputProps = {
  label: string;
  dialCode: string;
  onDialCodeChange: (code: string) => void;
  number: string;
  onNumberChange: (digits: string) => void;
  searchPlaceholder: string;
};

export default function PhoneInput({
  label,
  dialCode,
  onDialCodeChange,
  number,
  onNumberChange,
  searchPlaceholder,
}: PhoneInputProps) {
  return (
    <div className="flex h-14 w-full items-center border border-white/20 bg-white/10 px-4">
      <div className="flex w-full flex-col justify-center">
        <span className="text-[12px] leading-normal text-white/60">{label}</span>
        <div className="flex items-center gap-2">
          <CountryCodeDropdown
            dialCode={dialCode}
            onChange={onDialCodeChange}
            searchPlaceholder={searchPlaceholder}
          />
          <input
            type="tel"
            value={number}
            onChange={(event) => onNumberChange(event.target.value.replace(/\D/g, ""))}
            className="w-full bg-transparent text-base text-white outline-none"
          />
        </div>
      </div>
    </div>
  );
}

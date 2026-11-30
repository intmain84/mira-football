type RadioCardOption = { value: string; title: string; subtitle: string };

type RadioCardGroupProps = {
  options: RadioCardOption[];
  value: string | null;
  onChange: (value: string) => void;
  name: string;
};

export default function RadioCardGroup({
  options,
  value,
  onChange,
  name,
}: RadioCardGroupProps) {
  return (
    <div
      className="flex w-full flex-col gap-4"
      role="radiogroup"
      aria-label={name}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            className={`flex w-full cursor-pointer items-center gap-2.5 border bg-white/10 px-4 py-3 text-left backdrop-blur-sm transition-colors duration-200 ${
              isSelected ? "border-green" : "border-transparent"
            }`}
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-green">
              {isSelected && (
                <span className="size-2.5 rounded-full bg-green" />
              )}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-base text-white">{option.title}</span>
              <span className="text-[11px] text-stroke">{option.subtitle}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

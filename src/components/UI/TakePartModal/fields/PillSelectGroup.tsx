type PillOption = { value: string; label: string };

type PillSelectGroupProps = {
  options: PillOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
};

export default function PillSelectGroup({
  options,
  value,
  onChange,
  name,
}: PillSelectGroupProps) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            className={`px-3 py-1.5 s3 cursor-pointer rounded-full border transition-colors duration-200 ${
              isSelected
                ? "border-green bg-green text-dark-blue"
                : "border-dark-blue/20 bg-gray-background text-dark-blue/60"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

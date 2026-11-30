import ArrowIcon from "@/components/UI/icons/ArrowIcon";

export default function SliderArrows({
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  className?: string;
}) {
  return (
    <div className={`hidden lg:flex ${className ?? ""}`}>
      <button
        type="button"
        aria-label={prevLabel}
        onClick={onPrev}
        className="flex size-[2.875rem] cursor-pointer items-center justify-center border-r border-stroke bg-white text-dark-blue transition-colors duration-300 hover:bg-green"
      >
        <ArrowIcon className="size-full rotate-180" />
      </button>
      <button
        type="button"
        aria-label={nextLabel}
        onClick={onNext}
        className="flex size-[2.875rem] cursor-pointer items-center justify-center bg-white text-dark-blue transition-colors duration-300 hover:bg-green"
      >
        <ArrowIcon className="size-full" />
      </button>
    </div>
  );
}

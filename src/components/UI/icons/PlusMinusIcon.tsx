export default function PlusMinusIcon({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <span className={`relative block ${className ?? ""}`}>
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
      <span
        className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current transition-transform duration-300 ${
          open ? "rotate-0" : "rotate-90"
        }`}
      />
    </span>
  );
}

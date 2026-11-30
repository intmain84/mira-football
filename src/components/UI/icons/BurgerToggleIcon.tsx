export default function BurgerToggleIcon({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <span className={`relative block ${className ?? ""}`}>
      <span
        className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-300 ${
          open
            ? "translate-y-[-50%] rotate-45"
            : "translate-y-[calc(-50%-0.28125rem)] rotate-0"
        }`}
      />
      <span
        className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-300 ${
          open
            ? "translate-y-[-50%] -rotate-45"
            : "translate-y-[calc(-50%+0.21875rem)] rotate-0"
        }`}
      />
    </span>
  );
}

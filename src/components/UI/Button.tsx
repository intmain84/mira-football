type ButtonProps = {
  children: React.ReactNode;
  className?: string;
} & (
  | { href: string; onClick?: never; type?: never }
  | { href?: never; onClick: () => void; type?: "button" | "submit" }
);

const buttonClassName =
  "s3-caps flex cursor-pointer items-center justify-center bg-green px-6 py-4 text-black transition-colors duration-300 hover:bg-green-light";

export default function Button({ children, className, ...props }: ButtonProps) {
  if ("href" in props && props.href) {
    return (
      <a href={props.href} className={`${buttonClassName} ${className ?? ""}`}>
        {children}
      </a>
    );
  }

  const { onClick, type = "button" } = props as Extract<ButtonProps, { onClick: () => void }>;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${buttonClassName} ${className ?? ""}`}
    >
      {children}
    </button>
  );
}

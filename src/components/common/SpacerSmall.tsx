const paddings = {
  mobile: "pt-0",
  md: "md:pt-6", // 1.5rem / 24px
};

export default function SpacerSmall(
  props: React.HTMLAttributes<HTMLDivElement>,
) {
  return (
    <div
      {...props}
      className={`w-full ${paddings.mobile} ${paddings.md} ${props.className ?? ""}`}
    />
  );
}

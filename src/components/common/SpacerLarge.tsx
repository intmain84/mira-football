const paddings = {
  mobile: "pt-16", // 4rem / 64px
  md: "md:pt-30", // 7.5rem / 120px
};

export default function SpacerLarge(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`w-full ${paddings.mobile} ${paddings.md} ${props.className ?? ""}`} />;
}

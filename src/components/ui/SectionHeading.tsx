interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div data-reveal className="mb-12 flex items-baseline justify-between border-b border-white/5 pb-5">
      <h2 className="text-2xl font-medium tracking-tight md:text-3xl">{title}</h2>
      <span className="text-xs uppercase tracking-[0.2em] text-muted">({label})</span>
    </div>
  );
}
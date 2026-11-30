interface SectionHeadingProps {
  label: string;
  title: string;
}

export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div data-reveal className="flex items-baseline gap-4 mb-12">
      <span className="text-sm text-accent">({label})</span>
      <h2 className="text-3xl md:text-4xl font-medium tracking-tight">{title}</h2>
    </div>
  );
}
import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
        <SectionHeading label="04" title="Skills" />
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">{category}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
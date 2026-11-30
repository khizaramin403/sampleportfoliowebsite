import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/5">
      <SectionHeading label="04" title="Skills" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10" data-reveal>
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-xs text-accent uppercase tracking-widest mb-4">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="text-sm px-3 py-1 rounded-full border border-white/10 text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
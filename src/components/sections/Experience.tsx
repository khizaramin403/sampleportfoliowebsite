import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/5">
      <SectionHeading label="02" title="Experience" />
      <div className="space-y-16" data-reveal>
        {experience.map((job) => (
          <article key={`${job.company}-${job.period}`} className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-sm text-muted">{job.period}</p>
              <p className="text-xs text-muted mt-1">{job.location ?? "Remote"}</p>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-2xl font-medium mb-1">{job.role}</h3>
              <p className="text-accent mb-6">{job.company}</p>
              <ul className="space-y-3 text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-accent/60 shrink-0">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
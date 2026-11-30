import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
        <SectionHeading label="02" title="Experience" />
        <div className="space-y-14" data-reveal>
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{job.period}</p>
                <p className="mt-2 text-xs text-muted/70">{job.location ?? "Remote"}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-xl font-medium md:text-2xl">{job.role}</h3>
                <p className="mt-1 text-sm text-muted">{job.company}</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-white/20">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}